import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import mapboxgl from "mapbox-gl";
import "./Map.css";
import {
  MAP_CENTER,
  MAP_ZOOM,
  MAP_STYLE,
  INTRO_STORAGE_KEY,
} from "../../utils/constants";
import Card from "../Card/Card";
import heartPin from "../../assets/icons/heartPin.svg";
import { getPoints } from "../../utils/api";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

function Map({
  filters = [],
  favorites = [],
  onToggleFavorite,
  favoritesOnly,
  collections,
  createCollection,
  saveToCollection,
  markerVariant = "default",
  redirectToHome = false,
  removePlaceFromAllCollections,
}) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [points, setPoints] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPoint, setSelectedPoint] = useState(null);

  const filteredPoints =
    filters.length === 0
      ? points
      : points.filter((point) => filters.includes(point.category));

  const visiblePoints = favoritesOnly ?? filteredPoints;

  const [isIntroOpen, setIsIntroOpen] = useState(
    () => !localStorage.getItem(INTRO_STORAGE_KEY),
  );

  useEffect(() => {
    getPoints()
      .then((data) => {
        setPoints(data);
      })
      .catch((err) => {
        console.error("Erro ao carregar dados:", err);

        setError("Não foi possível carregar os lugares.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!map.current) return;

    document.querySelectorAll(".mapboxgl-marker").forEach((el) => el.remove());

    visiblePoints.forEach((point) => {
      let marker;

      if (markerVariant === "favorites") {
        const markerElement = document.createElement("div");

        markerElement.className = "custom-marker";

        markerElement.innerHTML = `
      <img src="${heartPin}" alt="Favorito" />
    `;

        marker = new mapboxgl.Marker(markerElement);
      } else {
        marker = new mapboxgl.Marker();
      }

      marker.setLngLat(point.coordinates).addTo(map.current);

      marker.getElement().addEventListener("click", () => {
        if (redirectToHome) {
          navigate("/", {
            state: {
              selectedPoint: point,
            },
          });

          return;
        }

        setSelectedPoint(point);

        map.current.flyTo({
          center: point.coordinates,
          zoom: 13,
        });
      });
    });
  }, [visiblePoints, favorites, markerVariant, redirectToHome, navigate]);

  useEffect(() => {
    if (!mapContainer.current) return;
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: MAP_STYLE,
      center: MAP_CENTER,
      zoom: MAP_ZOOM,
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    if (location.state?.selectedPoint) {
      const point = location.state.selectedPoint;

      setSelectedPoint(point);

      if (map.current) {
        map.current.flyTo({
          center: point.coordinates,
          zoom: 13,
        });
      }
    }
  }, [location]);

  return (
    <main className="map-wrapper">
      <section
        ref={mapContainer}
        className="map"
        aria-label="Mapa interativo do Litoral Explorer"
      />

      {isLoading && (
        <div className="loader" role="status" aria-label="Carregando mapa">
          <div className="loader-spinner"></div>
        </div>
      )}

      {error && (
        <section className="error-message">
          <p>{error}</p>
        </section>
      )}

      {isIntroOpen && (
        <div className="intro-overlay">
          <section className="intro-modal" role="dialog" aria-modal="true">
            <h2>Litoral Explorer</h2>

            <p>
              Descubra praias escondidas, trilhas, cachoeiras e os melhores
              lugares da Costa Sul de São Sebastião.
            </p>

            <button
              type="button"
              onClick={() => {
                localStorage.setItem(INTRO_STORAGE_KEY, "true");
                setIsIntroOpen(false);
              }}
            >
              Explorar mapa
            </button>
          </section>
        </div>
      )}

      {selectedPoint && (
        <Card
          point={selectedPoint}
          onClose={() => setSelectedPoint(null)}
          onToggleFavorite={onToggleFavorite}
          isFavorite={favorites.some((fav) => fav.id === selectedPoint.id)}
          collections={collections}
          createCollection={createCollection}
          saveToCollection={saveToCollection}
          removePlaceFromAllCollections={removePlaceFromAllCollections}
        />
      )}
    </main>
  );
}

export default Map;
