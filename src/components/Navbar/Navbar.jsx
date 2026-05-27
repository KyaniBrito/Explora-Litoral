import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ onOpenFilter, isFilterOpen, onCloseFilter }) {
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const isSidebarPage =
    location.pathname === "/favoritos" || location.pathname === "/colecoes";

  function handleClose() {
    setIsOpen(false);
  }

  useEffect(() => {
    if (location.state?.openMenu) {
      setIsOpen(true);
    }
  }, [location]);

  // 🔥 FAVORITOS / COLEÇÕES
  if (isSidebarPage) {
    return (
      <>
        {!isOpen && (
          <button
            className="navbar__back"
            onClick={() =>
              navigate("/", {
                state: { openMenu: true },
              })
            }
          >
            ←
          </button>
        )}

        {isOpen && (
          <div className="menu-overlay" onClick={() => setIsOpen(false)} />
        )}

        <div className={`menu ${isOpen ? "open" : ""}`}>
          <button className="close-button" onClick={() => setIsOpen(false)}>
            ✕
          </button>

          <nav className="menu__nav">
            <Link to="/favoritos" onClick={handleClose}>
              Favoritos
            </Link>

            <Link to="/colecoes" onClick={handleClose}>
              Coleções
            </Link>
          </nav>
        </div>
      </>
    );
  }

  // 🔥 MENU NORMAL MAPA
  return (
    <>
      {!isOpen && (
        <button
          className="menu-button"
          onClick={() => {
            if (isFilterOpen) {
              onCloseFilter();
              setIsOpen(true);
            } else {
              setIsOpen(true);
            }
          }}
        >
          {isFilterOpen ? "←" : "☰"}
        </button>
      )}

      {isOpen && (
        <div className="menu-overlay" onClick={() => setIsOpen(false)} />
      )}

      <div className={`menu ${isOpen ? "open" : ""}`}>
        <button className="close-button" onClick={() => setIsOpen(false)}>
          ✕
        </button>

        <nav className="menu__nav">
          <Link to="/favoritos" onClick={handleClose}>
            Favoritos
          </Link>

          <Link to="/colecoes" onClick={handleClose}>
            Coleções
          </Link>

          <button
            onClick={() => {
              handleClose();
              onOpenFilter();
            }}
          >
            Filtrar interesses
          </button>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
