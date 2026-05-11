import { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://10.19.145.84:4000");

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [usuario, setUsuario] = useState("");
  const [equipo, setEquipo] = useState("");

  useEffect(() => {
    socket.on("mensaje-sistema", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("recibir-mensaje", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("mensaje-sistema");
      socket.off("recibir-mensaje");
    };
  }, []);

  const sendMessage = () => {
    if (!usuario.trim()) {
      alert("⚠️ Ingresa tu nombre");
      return;
    }

    if (!equipo.trim()) {
      alert("⚠️ Ingresa el nombre del equipo");
      return;
    }

    if (!input.trim()) {
      alert("⚠️ Falta escribir un mensaje");
      return;
    }

    const msg = {
      usuario,
      equipo,
      texto: input,
    };

    socket.emit("enviar-mensaje", msg);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <h2>Chat PRO</h2>

      <div className="user-info">
        <input
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          placeholder="Tu nombre"
        />

        <input
          type="text"
          value={equipo}
          onChange={(e) => setEquipo(e.target.value)}
          placeholder="Tu equipo"
        />
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="✏️ Escribe un mensaje..."
        />

        <button onClick={sendMessage}>📤 Enviar</button>
      </div>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            <div className="message-header">
              <strong>
                {msg.usuario} ({msg.equipo || "Sistema"})
              </strong>
              <span>{msg.fecha}</span>
            </div>

            <p>{msg.texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chat;