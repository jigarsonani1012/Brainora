const http = require("http");
const { Server } = require("socket.io");
const { app } = require("./app");
const { env } = require("./config/env");
const { registerSockets } = require("./sockets");

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: env.clientUrl,
    credentials: true,
  },
});

registerSockets(io);

server.listen(env.port, () => {
  console.log(`Brainora server running on http://localhost:${env.port}`);
});
