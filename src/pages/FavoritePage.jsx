import { useNavigate } from "react-router-dom";
import "./FavoritePage.css";
import likeButtonActive from "../../src/assets/icons/likeButtonActive.svg";
import Map from "../components/Map/Map";

function FavoritePage({ favorites, onToggleFavorite }) {
  const navigate = useNavigate();
  return (
    <div className="favorites-page">
      <div className="favorites-list">
        <h1 className="favorites__title">Seus favoritos</h1>

        {favorites.length === 0 ? (
          <p className="favorites__empty">Nenhum lugar salvo ainda 🌿</p>
        ) : (
          <div className="favorites__grid">
            {favorites.map((point) => (
              <div key={point.id} className="favorite-card">
                {point.image && (
                  <img
                    src={point.image}
                    alt={point.name}
                    className="favorite-card__image"
                  />
                )}

                <div className="favorite-card__content">
                  <div className="favorite-card__header">
                    <h3>{point.name}</h3>

                    <button onClick={() => onToggleFavorite(point)}>
                      <img src={likeButtonActive} alt="Remover dos favoritos" />
                    </button>
                  </div>

                  {point.description && (
                    <p className="favorite-card__description">
                      {point.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="favorites-map" onClick={() => navigate("/")}>
        <Map
          favoritesOnly={favorites}
          markerVariant="favorites"
          redirectToHome={true}
        />
      </div>
    </div>
  );
}

export default FavoritePage;
