
function sendMessage() {
    const message = document.getElementById('chat-input').value;
    if (!message) return;
    
    fetch('/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('chat').innerHTML += `<p><strong>You:</strong> ${message}</p>`;
        document.getElementById('chat').innerHTML += `<p><strong>AI:</strong> ${data.response}</p>`;
        document.getElementById('chat-input').value = '';
    });
}

function updateMood(mood) {
    fetch('/mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood: mood })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('mood-insight').textContent = `Personalized Insight: ${data.insight}`;
    });
}

function openJournal() {
    alert("Starting your guided journal...");
}
    