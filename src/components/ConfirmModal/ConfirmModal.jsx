import { useEffect } from "react";
import "./ConfirmModal.css";

function ConfirmModal({ onConfirm, onClose }) {
  useEffect(() => {
    function handleEsc(evt) {
      if (evt.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  return (
    <div className="confirm-overlay" aria-hidden="true" onClick={onClose}>
      <section
        className="confirm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(evt) => evt.stopPropagation()}
      >
        <h2 id="confirm-title">Remover lugar salvo?</h2>

        <p>Deseja remover este lugar das suas coleções?</p>

        <div className="confirm-actions">
          <button type="button" onClick={onClose}>
            Cancelar
          </button>

          <button className="confirm-remove" type="button" onClick={onConfirm}>
            Remover
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmModal;
