import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import {
  CATEGORIES,
  FAVORITES_STORAGE_KEY,
  COLLECTIONS_STORAGE_KEY,
} from "./utils/constants";
import MapPage from "./pages/MapPage";
import FavoritePage from "./pages/FavoritePage";
import Navbar from "./components/Navbar/Navbar";
import CollectionsPage from "./pages/CollectionsPage";
import Filter from "./components/Filter/Filter";

function App() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [filters, setFilters] = useState([]);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);

    return saved ? JSON.parse(saved) : [];
  });

  const [collections, setCollections] = useState(() => {
    const saved = localStorage.getItem(COLLECTIONS_STORAGE_KEY);

    return saved ? JSON.parse(saved) : [];
  });

  function toggleFilter(category) {
    setFilters((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category],
    );
  }

  function toggleFavorite(point) {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === point.id);

      return exists
        ? prev.filter((item) => item.id !== point.id)
        : [...prev, point];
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

  function removePlaceFromCollection(collectionId, pointId) {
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

  function removePlaceFromAllCollections(pointId) {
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
              removePlaceFromAllCollections={removePlaceFromAllCollections}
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
              removePlaceFromCollection={removePlaceFromCollection}
            />
          }
        />
      </Routes>
      {isFilterOpen && (
        <Filter
          categories={CATEGORIES}
          filters={filters}
          onToggle={toggleFilter}
          onClose={() => setIsFilterOpen(false)}
        />
      )}
    </BrowserRouter>
  );
}

export default App;
