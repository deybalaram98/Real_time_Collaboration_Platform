require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const app = require("./app");

connectDB();

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

require("./sockets/document.socket")(io);

server.listen(process.env.PORT, () =>
  console.log("Server running on port", process.env.PORT)
);
