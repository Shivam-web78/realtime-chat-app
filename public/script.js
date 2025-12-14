const socket = io();

let username = "";

function joinChat() {
  const input = document.getElementById("usernameInput");
  username = input.value.trim();

  if (!username) return alert("Enter a username");

  socket.emit("join", username);

  document.getElementById("login").classList.add("hidden");
  document.getElementById("chatApp").classList.remove("hidden");
}

function sendMessage() {
  const input = document.getElementById("messageInput");
  const message = input.value.trim();

  if (message) {
    socket.emit("chatMessage", message);
    input.value = "";
  }
  function handleEnter(event) {
  if (event.key === "Enter" ) {
    sendMessage();
  }
}
}
function handleEnter(event) {
  if (event.key === "Enter" ) {
    sendMessage();
  }
}


// Receive messages
socket.on("chatMessage", (data) => {
  const messages = document.getElementById("messages");

  const div = document.createElement("div");
  div.classList.add("message");

  if (data.user === username) {
    div.classList.add("me");
  }

  div.innerHTML = `
    <strong>${data.user}</strong>: ${data.text}
    <div class="time">${data.time}</div>
  `;

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
});

// User list
socket.on("userList", (users) => {
  const ul = document.getElementById("users");
  ul.innerHTML = "";
  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = user;
    ul.appendChild(li);
  });
});

// Status updates
socket.on("status", (msg) => {
  const messages = document.getElementById("messages");
  const div = document.createElement("div");
  div.classList.add("message");
  div.innerHTML = `<em>${msg}</em>`;
  messages.appendChild(div);
});
