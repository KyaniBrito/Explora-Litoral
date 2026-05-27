import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CollectionsPage.css";
import Map from "../components/Map/Map";
import ConfirmModal from "../components/ConfirmModal/ConfirmModal";

function CollectionsPage({ collections, removeFromCollection }) {
  const navigate = useNavigate();

  const [selectedCollection, setSelectedCollection] = useState(null);

  const [placeToRemove, setPlaceToRemove] = useState(null);

  return (
    <div className="collections-page">
      <div className="collections-sidebar">
        <h1 className="collections-title">Suas coleções</h1>

        {collections.length === 0 ? (
          <p className="collections-empty">Nenhuma coleção criada ainda</p>
        ) : (
          <>
            <div className="collections-grid">
              {collections.map((collection) => (
                <div
                  key={collection.id}
                  className={`collection-card ${
                    selectedCollection?.id === collection.id
                      ? "collection-card--active"
                      : ""
                  }`}
                  onClick={() => setSelectedCollection(collection)}
                >
                  <h2>{collection.name}</h2>

                  <div className="collection-preview">
                    {collection.places.slice(0, 3).map((place) => (
                      <img key={place.id} src={place.image} alt={place.name} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {selectedCollection && (
              <div className="collection-places">
                <h2 className="collection-places__title">
                  {selectedCollection.name}
                </h2>

                <div className="collection-places__grid">
                  {selectedCollection.places.map((place) => (
                    <div key={place.id} className="favorite-card">
                      {place.image && (
                        <img
                          src={place.image}
                          alt={place.name}
                          className="favorite-card__image"
                        />
                      )}

                      <div className="favorite-card__content">
                        <div className="favorite-card__header">
                          <h3>{place.name}</h3>

                          <button onClick={() => setPlaceToRemove(place)}>
                            ✕
                          </button>
                        </div>

                        <p className="favorite-card__description">
                          {place.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="collections-map" onClick={() => navigate("/")}>
        <Map favoritesOnly={selectedCollection?.places} redirectToHome={true} />
      </div>
      {placeToRemove && (
        <ConfirmModal
          onClose={() => setPlaceToRemove(null)}
          onConfirm={() => {
            removeFromCollection(selectedCollection.id, placeToRemove.id);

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
    </div>
  );
}

export default CollectionsPage;
