function Modal({ message, onClose }) {
  return (
    <div className="modal-bg">
      <div className="modal">
        <h3>{message}</h3>
        <button onClick={onClose}>Aceptar</button>
      </div>
    </div>
  );
}

export default Modal;