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
  removePlaceFromAllCollections,
}) {
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const isSaved = collections.some((collection) =>
    collection.places.some((place) => place.id === point.id),
  );

  return (
    <>
      <div className="card">
        <button
          type="button"
          className="card__close"
          aria-label="Fechar cartão"
          onClick={onClose}
        >
          ✕
        </button>

        {point.image && (
          <img src={point.image} alt={point.name} className="card__image" />
        )}

        <section className="card__content">
          <header className="card__header">
            <h2 className="card__title">{point.name}</h2>

            <nav className="card__actions">
              <button
                type="button"
                className="card__favorite"
                aria-label={
                  isFavorite
                    ? "Remover dos favoritos"
                    : "Adicionar aos favoritos"
                }
                onClick={() => onToggleFavorite(point)}
              >
                <img
                  src={isFavorite ? likeButtonActive : likeButton}
                  alt=""
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                className="card__save"
                aria-label={
                  isSaved ? "Remover das coleções" : "Salvar em coleção"
                }
                onClick={() => {
                  if (isSaved) {
                    setIsConfirmOpen(true);
                  } else {
                    setIsSaveModalOpen(true);
                  }
                }}
              >
                <img
                  src={isSaved ? bookMarkActive : bookMark}
                  alt=""
                  aria-hidden="true"
                />
              </button>
            </nav>
          </header>

          <p className="card__description">{point.description}</p>

          <p className="card__category">
            <strong>Categoria:</strong> {point.category}
          </p>

          {point.characteristics && (
            <section className="card__details">
              {Object.entries(point.characteristics).map(([key, value]) => (
                <p key={key}>
                  <strong>{key}:</strong> {value}
                </p>
              ))}
            </section>
          )}
        </section>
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
            removePlaceFromAllCollections(point.id);

            setIsConfirmOpen(false);
          }}
        />
      )}
    </>
  );
}

export default Card;
