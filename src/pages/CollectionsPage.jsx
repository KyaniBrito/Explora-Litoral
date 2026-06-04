import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CollectionsPage.css";
import Map from "../components/Map/Map";
import ConfirmModal from "../components/ConfirmModal/ConfirmModal";

function CollectionsPage({ collections, removePlaceFromCollection }) {
  const navigate = useNavigate();

  const [selectedCollection, setSelectedCollection] = useState(null);

  const [placeToRemove, setPlaceToRemove] = useState(null);

  return (
    <main className="collections-page">
      <section className="collections-sidebar">
        <h1 className="collections-title">Suas coleções</h1>

        {collections.length === 0 ? (
          <p className="collections-empty">Nenhuma coleção criada ainda</p>
        ) : (
          <>
            <ul className="collections-grid">
              {collections.map((collection) => (
                <li key={collection.id}>
                  <article
                    className={`collection-card ${
                      selectedCollection?.id === collection.id
                        ? "collection-card--active"
                        : ""
                    }`}
                    onClick={() => setSelectedCollection(collection)}
                    role="button"
                    tabIndex={0}
                  >
                    <h2>{collection.name}</h2>

                    <div className="collection-preview">
                      {collection.places.slice(0, 3).map((place) => (
                        <img
                          key={place.id}
                          src={place.image}
                          alt={place.name}
                        />
                      ))}
                    </div>
                  </article>
                </li>
              ))}
            </ul>

            {selectedCollection && (
              <section className="collection-places">
                <h2 className="collection-places__title">
                  {selectedCollection.name}
                </h2>

                <ul className="collection-places__grid">
                  {selectedCollection.places.map((place) => (
                    <li key={place.id}>
                      <article className="favorite-card">
                        {place.image && (
                          <img
                            src={place.image}
                            alt={place.name}
                            className="favorite-card__image"
                          />
                        )}

                        <div className="favorite-card__content">
                          <header className="favorite-card__header">
                            <h3>{place.name}</h3>

                            <button
                              type="button"
                              aria-label={`Remover ${place.name} da coleção`}
                              onClick={() => setPlaceToRemove(place)}
                            >
                              ✕
                            </button>
                          </header>

                          <p className="favorite-card__description">
                            {place.description}
                          </p>
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </section>

      <aside
        className="collections-map"
        onClick={() => navigate("/")}
        aria-label="Mapa das coleções"
      >
        <Map favoritesOnly={selectedCollection?.places} redirectToHome={true} />
      </aside>
      {placeToRemove && (
        <ConfirmModal
          onClose={() => setPlaceToRemove(null)}
          onConfirm={() => {
            removePlaceFromCollection(selectedCollection.id, placeToRemove.id);

            setSelectedCollection((prev) => ({
              ...prev,
              places: prev.places.filter(
                (place) => place.id !== placeToRemove.id,
              ),
            }));

            setPlaceToRemove(null);
          }}
        />
      )}
    </main>
  );
}

export default CollectionsPage;
