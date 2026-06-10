const form = document.getElementById('chatForm');
const input = document.getElementById('userInput');
const chatWindow = document.getElementById('chatWindow');

const replies = [
  "I can help build websites, write code, and explain ideas.",
  "I am a starter UI right now, but I can be connected to a real AI later.",
  "Try asking me to make pages, buttons, or app layouts.",
  "That is a good idea. We can make Ai into a full assistant app."
];

function addMessage(text, type) {
  const message = document.createElement('div');
  message.className = `msg ${type}`;
  message.textContent = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  input.value = '';

  const reply = replies[Math.floor(Math.random() * replies.length)];
  setTimeout(() => addMessage(reply, 'bot'), 350);
});
