import { useNavigate } from "react-router-dom";
import "./FavoritePage.css";
import likeButtonActive from "../assets/icons/likeButtonActive.svg";
import Map from "../components/Map/Map";

function FavoritePage({ favorites, onToggleFavorite }) {
  const navigate = useNavigate();
  return (
    <main className="favorites-page">
      <section className="favorites-list">
        <h1 className="favorites__title">Seus favoritos</h1>

        {favorites.length === 0 ? (
          <p className="favorites__empty">Nenhum lugar salvo ainda 🌿</p>
        ) : (
          <ul className="favorites__grid">
            {favorites.map((point) => (
              <li key={point.id}>
                <article className="favorite-card">
                  {point.image && (
                    <img
                      src={point.image}
                      alt={point.name}
                      className="favorite-card__image"
                    />
                  )}

                  <div className="favorite-card__content">
                    <header className="favorite-card__header">
                      <h3>{point.name}</h3>

                      <button
                        type="button"
                        aria-label="Remover dos favoritos"
                        onClick={() => onToggleFavorite(point)}
                      >
                        <img src={likeButtonActive} alt="" aria-hidden="true" />
                      </button>
                    </header>

                    {point.description && (
                      <p className="favorite-card__description">
                        {point.description}
                      </p>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>

      <aside className="favorites-map" onClick={() => navigate("/")}>
        <Map
          favoritesOnly={favorites}
          markerVariant="favorites"
          redirectToHome={true}
        />
      </aside>
    </main>
  );
}

export default FavoritePage;
