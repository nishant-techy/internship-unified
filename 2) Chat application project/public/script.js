const socket = io("https://chat-backend-945488664239.us-central1.run.app", {
  transports: ["websocket", "polling"],
});

// DOM Elements
const authScreen = document.getElementById("auth-screen");
const chatScreen = document.getElementById("chat-screen");
const usernameInput = document.getElementById("username-input");
const roomInput = document.getElementById("room-input");
const joinBtn = document.getElementById("join-btn");
const messagesContainer = document.getElementById("messages-container");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");
const roomName = document.getElementById("room-name");
const userCount = document.getElementById("user-count");

// Join chat room
joinBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const room = roomInput.value.trim() || "general";

  if (username) {
    socket.emit("join-room", { username, room });

    authScreen.classList.add("hidden");
    chatScreen.classList.remove("hidden");
    roomName.textContent = `Room: ${room}`;

    messageInput.focus();
  }
});

// Send message
function sendMessage() {
  const message = messageInput.value.trim();
  if (message) {
    socket.emit("send-message", { message });
    messageInput.value = "";
  }
}

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

// Socket event handlers
socket.on("new-message", (data) => addMessageToChat(data));
socket.on("user-joined", (data) => {
  addSystemMessage(data);
  userCount.textContent = `Users: ${data.userCount}`;
});
socket.on("user-left", (data) => {
  addSystemMessage(data);
  userCount.textContent = `Users: ${data.userCount}`;
});
socket.on("room-info", (data) => {
  userCount.textContent = `Users: ${data.userCount}`;
});

// Display functions
function addMessageToChat(data) {
  const messageDiv = document.createElement("div");
  messageDiv.className = "message";
  messageDiv.innerHTML = `
    <span class="username">${data.username}</span>
    <span class="timestamp">${data.timestamp}</span>
    <div class="message-content">${data.message}</div>
  `;
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addSystemMessage(data) {
  const systemDiv = document.createElement("div");
  systemDiv.className = "system-message";
  systemDiv.textContent = data.message;
  messagesContainer.appendChild(systemDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}
