import "./Filter.css";

function Filter({ categories, filters, onToggle, onClose }) {
  return (
    <div className="filter-overlay" onClick={onClose}>
      <div className="filter-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Filtrar interesses</h2>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onToggle(cat)}
            className={filters.includes(cat) ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Filter;
