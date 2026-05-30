const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  // You can allow CORS from your hosting origin here if needed
  cors: {
    origin: "*", // replace "*" with your firebase hosting origin later for security
    methods: ["GET", "POST"]
  }
});

// Serve any static frontend from /public (optional)
app.use(express.static(path.join(__dirname, 'public')));

const users = {};
const rooms = {};

io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  socket.on('join-room', (data) => {
    const { username, room } = data;
    users[socket.id] = { username, room };
    socket.join(room);

    if (!rooms[room]) rooms[room] = { users: [] };
    rooms[room].users.push(username);

    socket.to(room).emit('user-joined', {
      username,
      message: `${username} joined the room`,
      timestamp: new Date().toLocaleTimeString(),
      userCount: rooms[room].users.length
    });

    socket.emit('room-info', {
      roomName: room,
      users: rooms[room].users,
      userCount: rooms[room].users.length
    });
  });

  socket.on('send-message', (data) => {
    const user = users[socket.id];
    if (user) {
      io.to(user.room).emit('new-message', {
        username: user.username,
        message: data.message,
        timestamp: new Date().toLocaleTimeString()
      });
    }
  });

  socket.on('disconnect', () => {
    const user = users[socket.id];
    if (user) {
      const room = rooms[user.room];
      if (room) {
        room.users = room.users.filter(u => u !== user.username);
        socket.to(user.room).emit('user-left', {
          username: user.username,
          message: `${user.username} left the room`,
          timestamp: new Date().toLocaleTimeString(),
          userCount: room.users.length
        });
      }
      delete users[socket.id];
    }
  });
});

// IMPORTANT: use environment PORT and bind to 0.0.0.0
const PORT = process.env.PORT || 8080;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
