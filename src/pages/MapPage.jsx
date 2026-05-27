import Map from "../components/Map/Map";

function MapPage({
  filters,
  favorites,
  onToggleFavorite,
  collections,
  createCollection,
  saveToCollection,
  removeFromCollections,
}) {
  return (
    <Map
      filters={filters}
      favorites={favorites}
      onToggleFavorite={onToggleFavorite}
      collections={collections}
      createCollection={createCollection}
      saveToCollection={saveToCollection}
      removeFromCollections={removeFromCollections}
    />
  );
}

export default MapPage;
