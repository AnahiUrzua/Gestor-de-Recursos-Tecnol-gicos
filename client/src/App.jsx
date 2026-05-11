import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import Header from "./components/Header";
import ChallengeForm from "./components/ChallengeForm";
import ChallengeList from "./components/ChallengeList";
import Modal from "./components/Modal";
import Chat from "./components/Chat";
import "./styles.css";

const socket = io("http://localhost:4000");

function App() {
  const [challenges, setChallenges] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    socket.on("loadChallenges", (data) => {
      setChallenges(data);
    });

    return () => {
      socket.off("loadChallenges");
    };
  }, []);

  const addChallenge = (challenge) => {
    socket.emit("newChallenge", challenge);
    setShowModal(true);
  };

  return (
    <div>
      <Header />

      <main className="container">
        <ChallengeForm onAddChallenge={addChallenge} />

        <ChallengeList challenges={challenges} />

        <Chat />
      </main>

      {showModal && (
        <Modal
          message="Reto registrado correctamente"
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default App;