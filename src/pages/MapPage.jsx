import Map from "../components/Map/Map";

function MapPage({
  filters,
  favorites,
  onToggleFavorite,
  collections,
  createCollection,
  saveToCollection,
  removePlaceFromAllCollections,
}) {
  return (
    <Map
      filters={filters}
      favorites={favorites}
      onToggleFavorite={onToggleFavorite}
      collections={collections}
      createCollection={createCollection}
      saveToCollection={saveToCollection}
      removePlaceFromAllCollections={removePlaceFromAllCollections}
    />
  );
}

export default MapPage;
