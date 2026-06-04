import { useState, useEffect } from "react";
import "./SaveModal.css";

function SaveModal({
  point,
  collections,
  createCollection,
  saveToCollection,
  onClose,
}) {
  const [newCollectionName, setNewCollectionName] = useState("");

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

  function handleCreateCollection() {
    if (!newCollectionName.trim()) return;

    const newCollection = createCollection(newCollectionName);

    saveToCollection(newCollection.id, point);

    setNewCollectionName("");

    onClose();
  }

  return (
    <div className="save-modal-overlay" aria-hidden="true" onClick={onClose}>
      <section
        className="save-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="save-modal__close" onClick={onClose}>
          ✕
        </button>

        <h2 id="save-modal-title">Salvar em</h2>

        <div className="save-modal__collections">
          {collections.map((collection) => (
            <button
              type="button"
              key={collection.id}
              className="save-modal__collection"
              onClick={() => {
                saveToCollection(collection.id, point);
                onClose();
              }}
            >
              {collection.name}
            </button>
          ))}
        </div>

        <form
          className="save-modal__create"
          onSubmit={(e) => {
            e.preventDefault();
            handleCreateCollection();
          }}
        >
          <input
            id="collection-name"
            type="text"
            placeholder="Nova coleção"
            value={newCollectionName}
            onChange={(e) => setNewCollectionName(e.target.value)}
            required
          />

          <button type="button" onClick={handleCreateCollection}>
            Criar coleção
          </button>
        </form>
      </section>
    </div>
  );
}

export default SaveModal;
