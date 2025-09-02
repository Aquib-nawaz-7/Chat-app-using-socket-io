const socket = io('http://localhost:8000');

const form = document.getElementById('form');
const messageInput = document.getElementById('msg');
const messageContainer = document.querySelector('.message');

const append = (message, position) => {
    const messageElement = document.createElement('div');
    messageElement.innerText = message;

    // Use correct bubble class names
    if (position === 'left') {
        messageElement.classList.add('msgleft');
    } else if (position === 'right') {
        messageElement.classList.add('msgright');
    }

    messageContainer.append(messageElement);
    messageContainer.scrollTop = messageContainer.scrollHeight;
};
const name = prompt("Enter your name:");

// Emit new user joined event
socket.emit('new-user-joined', name);

// Listen for user joined events
socket.on('user-joined', name => {
    append(`${name} joined the chat`, 'left'); // shows on left
});

socket.on('user-left', name => {
    append(`${name} left the chat`, 'left'); // shows on left
});

socket.on('receive', data => {
    append(`${data.name}: ${data.message}`, 'left'); // shows on left
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput.value.trim();
    if (message) {
        append(`You: ${message}`, 'right'); // shows on right
        socket.emit('send', message);
        messageInput.value = '';
    }
});

