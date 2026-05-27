import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import mapboxgl from "mapbox-gl";
import "./Map.css";
import Card from "../Card/Card";
import heartPin from "../../assets/icons/heartPin.svg";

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
  removeFromCollections,
}) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [points, setPoints] = useState([]);
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState(null);

  const filteredPoints =
    filters.length === 0
      ? points
      : points.filter((point) => filters.includes(point.category));

  const visiblePoints = favoritesOnly ?? filteredPoints;

  useEffect(() => {
    fetch("/data/points.json")
      .then((res) => res.json())
      .then((data) => {
        setPoints(data);
      })
      .catch((err) => {
        console.error("Erro ao carregar dados:", err);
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
  }, [visiblePoints, favorites]);

  useEffect(() => {
    if (!mapContainer.current) return;
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [-45.63857608163475, -23.776110870706304],
      zoom: 11,
    });
  }, []);

  useEffect(() => {
    const seen = localStorage.getItem("introSeen");

    if (!seen) {
      setIsIntroOpen(true);
    }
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
    <div className="map-wrapper">
      <div ref={mapContainer} className="map" />

      {isIntroOpen && (
        <div className="intro-overlay">
          <div className="intro-modal">
            <h2>Litoral Explorer</h2>

            <p>
              Descubra praias escondidas, trilhas, cachoeiras e os melhores
              lugares da Costa Sul de São Sebastião.
            </p>

            <button
              onClick={() => {
                localStorage.setItem("introSeen", "true");
                setIsIntroOpen(false);
              }}
            >
              Explorar mapa
            </button>
          </div>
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
          removeFromCollections={removeFromCollections}
        />
      )}
    </div>
  );
}

export default Map;
