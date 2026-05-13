function registerSockets(io) {
  io.on("connection", (socket) => {
    socket.emit("brainora:connected", { id: socket.id, timestamp: new Date().toISOString() });

    socket.on("brainora:presence", (payload) => {
      socket.broadcast.emit("brainora:presence", payload);
    });
  });
}

module.exports = { registerSockets };
