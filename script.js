// שנו את הכתובת הזו לכתובת ה-Production URL מתוך ה-Chat Trigger ב-n8n
var WEBHOOK_URL = "http://localhost:5678/webhook/PUT-YOUR-ID-HERE/chat";

var messageList = document.getElementById('messageList');
var inputField = document.getElementById('userInput');
var sendBtn = document.getElementById('sendBtn');

function addMessage(sender, text, cssClass) {
    var p = document.createElement('p');
    p.className = cssClass;
    var strong = document.createElement('strong');
    strong.textContent = sender + ": ";
    p.appendChild(strong);
    p.appendChild(document.createTextNode(text));
    messageList.appendChild(p);
    messageList.scrollTop = messageList.scrollHeight;
}

function sendMessage() {
    var userText = inputField.value.trim();
    if (userText === "") {
        return;
    }

    addMessage("אני", userText, "user-msg");
    inputField.value = "";

    fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chatInput: userText })
    })
    .then(function(res) { return res.json(); })
    .then(function(data) {
        addMessage("בוט", data.output, "bot-msg");
    })
    .catch(function() {
        addMessage("בוט", "אירעה שגיאה, נסו שוב מאוחר יותר.", "bot-msg");
    });
}

sendBtn.onclick = sendMessage;
inputField.addEventListener('keydown', function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});
