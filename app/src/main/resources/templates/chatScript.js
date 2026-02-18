function setConnected(connected) {
    document.getElementById('sendMessage').disabled = !connected;
}    


function connect() {
    let socket = new SockJS('/chat');
    let stompClient = Stomp.over(socket);   
    stompClient.connect({}, function (frame) {
        setConnected(true);   
        stompClient.subscribe('/topic/messages', function (message) {
            showMessage(JSON.parse(message.body));
        });
    });
}


function sendMessage() {        
    let sender = document.getElementById('senderInput').value;
    let content = document.getElementById('messageInput').value;
    stompClient.send("/app/sendMessage", {}, JSON.stringify({'sender': sender, 'content': content}));
    document.getElementById('messageInput').value = '';
}


function showMessage(message) {
    let chat = document.getElementById('chat');
    let messageElement = document.createElement('div');
    messageElement.textContent=message.sender + ": " + message.content;
    messageElement.class = "border-bottom mb-1";
    chat.appendChild(messageElement);
    chat.scrollTop = chat.scrollHeight;
}


document.getElementById('sendMessage').addEventListener('onclick', function() {
    connect();
});

