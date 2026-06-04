import { useEffect } from "react";
import "./Filter.css";

function Filter({ categories, filters, onToggle, onClose }) {
  useEffect(() => {
    function handleEsc(evt) {
      if (evt.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  return (
    <div className="filter-overlay" aria-hidden="true" onClick={onClose}>
      <section
        className="filter-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="filter-title">Filtrar interesses</h2>

        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            aria-pressed={filters.includes(cat)}
            onClick={() => onToggle(cat)}
            className={filters.includes(cat) ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </section>
    </div>
  );
}

export default Filter;
