async function sendMessage() {

    let input = document.getElementById("message");
    let message = input.value;

    if(message === "")
        return;


    let chat = document.getElementById("chat-box");


    // Show user message
    chat.innerHTML += 
    `<div class="user-message">
        ${message}
    </div>`;


    input.value = "";


    // Send message to backend
    let response = await fetch(
        "https://your-worker-url/chat",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: message
            })
        }
    );


    let data = await response.json();


    // Show AI reply
    chat.innerHTML +=
    `<div class="ai-message">
        ${data.answer}
    </div>`;

    chat.scrollTop = chat.scrollHeight;
}