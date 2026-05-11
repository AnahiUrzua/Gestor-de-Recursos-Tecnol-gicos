const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

let challenges = [];

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  socket.emit("loadChallenges", challenges);

  // Mensaje del sistema al conectarse
  socket.emit("mensaje-sistema", {
    usuario: "Servidor NGN",
    equipo: "Sistema",
    texto: "Te has conectado al chat",
    fecha: new Date().toLocaleTimeString(),
  });

  socket.on("newChallenge", (challenge) => {
    challenges.push(challenge);
    io.emit("loadChallenges", challenges);
  });

  // Recibir mensajes del cliente
  socket.on("enviar-mensaje", (msg) => {
    const mensajeCompleto = {
      usuario: msg.usuario,
      equipo: msg.equipo,
      texto: msg.texto,
      fecha: new Date().toLocaleTimeString(),
    };

    console.log("Mensaje recibido:", mensajeCompleto);

    // Enviar a TODOS los clientes conectados
    io.emit("recibir-mensaje", mensajeCompleto);
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);
  });
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Servidor corriendo en http://localhost:4000");
});