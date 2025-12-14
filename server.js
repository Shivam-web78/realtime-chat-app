const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let users = {}; // socketId -> username

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // User joins
  socket.on("join", (username) => {
    users[socket.id] = username;
    io.emit("userList", Object.values(users));
    io.emit("status", `${username} is online`);
  });

  // Receive message
  socket.on("chatMessage", (msg) => {
    const messageData = {
      user: users[socket.id],
      text: msg,
      time: new Date().toLocaleTimeString()
    };
    io.emit("chatMessage", messageData);
  });

  // User disconnects
  socket.on("disconnect", () => {
    const username = users[socket.id];
    delete users[socket.id];
    io.emit("userList", Object.values(users));
    if (username) {
      io.emit("status", `${username} went offline`);
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
