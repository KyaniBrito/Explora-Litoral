import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import MapPage from "../pages/MapPage";
import FavoritePage from "../pages/FavoritePage";
import Navbar from "../components/Navbar/Navbar";
import CollectionsPage from "../pages/CollectionsPage";
import Filter from "./Filter/Filter";

function App() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [filters, setFilters] = useState([]);

  const [favorites, setFavorites] = useState([]);

  const [collections, setCollections] = useState([]);

  const categories = [
    "Praias",
    "Gastronomia",
    "Trilhas",
    "Cachoeiras",
    "Ilhas",
    "Esportes Radicais",
    "Bares",
    "Mirantes",
  ];

  function toggleFilter(category) {
    setFilters((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category],
    );
  }

  useEffect(() => {
    const saved = localStorage.getItem("favorites");

    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const savedCollections = localStorage.getItem("collections");

    if (savedCollections) {
      setCollections(JSON.parse(savedCollections));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("collections", JSON.stringify(collections));
  }, [collections]);

  function toggleFavorite(point) {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.id === point.id);

      if (exists) {
        return prev.filter((item) => item.id !== point.id);
      } else {
        return [...prev, point];
      }
    });
  }

  function createCollection(name) {
    const newCollection = {
      id: Date.now(),
      name,
      places: [],
    };

    setCollections((prev) => [...prev, newCollection]);

    return newCollection;
  }

  function saveToCollection(collectionId, point) {
    setCollections((prev) =>
      prev.map((collection) => {
        if (collection.id !== collectionId) {
          return collection;
        }

        const alreadyExists = collection.places.some(
          (place) => place.id === point.id,
        );

        if (alreadyExists) {
          return collection;
        }

        return {
          ...collection,
          places: [...collection.places, point],
        };
      }),
    );
  }

  function removeFromCollection(collectionId, pointId) {
    setCollections((prev) =>
      prev.map((collection) => {
        if (collection.id !== collectionId) {
          return collection;
        }

        return {
          ...collection,
          places: collection.places.filter((place) => place.id !== pointId),
        };
      }),
    );
  }

  function removeFromCollections(pointId) {
    setCollections((prev) =>
      prev.map((collection) => ({
        ...collection,
        places: collection.places.filter((place) => place.id !== pointId),
      })),
    );
  }

  return (
    <BrowserRouter>
      <Navbar
        onOpenFilter={() => setIsFilterOpen(true)}
        isFilterOpen={isFilterOpen}
        onCloseFilter={() => setIsFilterOpen(false)}
      />
      <Routes>
        <Route
          path="/"
          element={
            <MapPage
              filters={filters}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              collections={collections}
              createCollection={createCollection}
              saveToCollection={saveToCollection}
              removeFromCollections={removeFromCollections}
            />
          }
        />
        <Route
          path="/mapa"
          element={
            <MapPage
              filters={filters}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              collections={collections}
              createCollection={createCollection}
              saveToCollection={saveToCollection}
            />
          }
        />
        <Route
          path="/favoritos"
          element={
            <FavoritePage
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/colecoes"
          element={
            <CollectionsPage
              collections={collections}
              removeFromCollection={removeFromCollection}
            />
          }
        />
      </Routes>
      {isFilterOpen && (
        <Filter
          categories={categories}
          filters={filters}
          onToggle={toggleFilter}
          onClose={() => setIsFilterOpen(false)}
        />
      )}
    </BrowserRouter>
  );
}

export default App;
