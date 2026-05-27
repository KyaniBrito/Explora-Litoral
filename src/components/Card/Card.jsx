import { useState } from "react";
import "./Card.css";
import SaveModal from "../SaveModal/SaveModal";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
import likeButton from "../../assets/icons/LikeButton.svg";
import likeButtonActive from "../../assets/icons/LikeButtonActive.svg";
import bookMark from "../../assets/icons/BookMark.svg";
import bookMarkActive from "../../assets/icons/BookMarkFill.svg";

function Card({
  point,
  onClose,
  onToggleFavorite,
  isFavorite,
  collections,
  createCollection,
  saveToCollection,
  removeFromCollections,
}) {
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const isSaved = collections.some((collection) =>
    collection.places.some((place) => place.id === point.id),
  );

  return (
    <>
      <div className="card">
        <button className="card__close" onClick={onClose}>
          ✕
        </button>

        {point.image && (
          <img src={point.image} alt={point.name} className="card__image" />
        )}

        <div className="card__content">
          <div className="card__header">
            <h2 className="card__title">{point.name}</h2>

            <div className="card__actions">
              <button
                className="card__favorite"
                onClick={() => onToggleFavorite(point)}
              >
                <img
                  src={isFavorite ? likeButtonActive : likeButton}
                  alt="Favoritar"
                />
              </button>

              <button
                className="card__save"
                onClick={() => {
                  if (isSaved) {
                    setIsConfirmOpen(true);
                  } else {
                    setIsSaveModalOpen(true);
                  }
                }}
              >
                <img src={isSaved ? bookMarkActive : bookMark} alt="Salvar" />
              </button>
            </div>
          </div>

          <p className="card__description">{point.description}</p>

          <p>
            <strong>Categoria:</strong> {point.category}
          </p>

          {point.subcategories?.length > 0 && (
            <p>
              <strong>Subcategorias:</strong> {point.subcategories.join(", ")}
            </p>
          )}

          {point.characteristics && (
            <div className="card__details">
              {Object.entries(point.characteristics).map(([key, value]) => (
                <p key={key}>
                  <strong>{key}:</strong> {value}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      {isSaveModalOpen && (
        <SaveModal
          point={point}
          collections={collections}
          createCollection={createCollection}
          saveToCollection={saveToCollection}
          onClose={() => setIsSaveModalOpen(false)}
        />
      )}

      {isConfirmOpen && (
        <ConfirmModal
          onClose={() => setIsConfirmOpen(false)}
          onConfirm={() => {
            removeFromCollections(point.id);

            setIsConfirmOpen(false);
          }}
        />
      )}
    </>
  );
}

export default Card;
