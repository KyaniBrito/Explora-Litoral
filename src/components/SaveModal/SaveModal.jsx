import { useState } from "react";
import "./SaveModal.css";

function SaveModal({
  point,
  collections,
  createCollection,
  saveToCollection,
  onClose,
}) {
  const [newCollectionName, setNewCollectionName] = useState("");

  function handleCreateCollection() {
    if (!newCollectionName.trim()) return;

    const newCollection = createCollection(newCollectionName);

    saveToCollection(newCollection.id, point);

    setNewCollectionName("");

    onClose();
  }

  return (
    <div className="save-modal-overlay" onClick={onClose}>
      <div className="save-modal" onClick={(e) => e.stopPropagation()}>
        <button className="save-modal__close" onClick={onClose}>
          ✕
        </button>

        <h2>Salvar em</h2>

        <div className="save-modal__collections">
          {collections.map((collection) => (
            <button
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

        <div className="save-modal__create">
          <input
            type="text"
            placeholder="Nova coleção"
            value={newCollectionName}
            onChange={(e) => setNewCollectionName(e.target.value)}
          />

          <button onClick={handleCreateCollection}>Criar coleção</button>
        </div>
      </div>
    </div>
  );
}

export default SaveModal;
