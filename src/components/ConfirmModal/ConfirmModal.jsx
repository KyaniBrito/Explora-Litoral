import "./ConfirmModal.css";

function ConfirmModal({ onConfirm, onClose }) {
  return (
    <div className="confirm-overlay">
      <div className="confirm-modal">
        <h2>Remover lugar salvo?</h2>

        <p>Deseja remover este lugar das suas coleções?</p>

        <div className="confirm-actions">
          <button onClick={onClose}>Cancelar</button>

          <button className="confirm-remove" onClick={onConfirm}>
            Remover
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
