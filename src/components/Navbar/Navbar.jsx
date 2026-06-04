import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ onOpenFilter, isFilterOpen, onCloseFilter }) {
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const sidebarRoutes = ["/favoritos", "/colecoes"];

  const isSidebarPage = sidebarRoutes.includes(location.pathname);

  function handleCloseMenu() {
    setIsOpen(false);
  }

  function handleOpenMenu() {
    if (isFilterOpen) {
      onCloseFilter();
    }

    setIsOpen(true);
  }

  function handleBackToMap() {
    navigate("/", {
      state: {
        openMenu: true,
      },
    });
  }

  function handleOpenFilters() {
    handleCloseMenu();
    onOpenFilter();
  }

  useEffect(() => {
    if (location.state?.openMenu) {
      setIsOpen(true);

      navigate(location.pathname, {
        replace: true,
        state: {},
      });
    }
  }, [location, navigate]);

  if (isSidebarPage) {
    return (
      <>
        {!isOpen && (
          <button
            type="button"
            className="navbar__back"
            onClick={handleBackToMap}
            aria-label="Voltar ao mapa"
          >
            ←
          </button>
        )}

        {isOpen && <div className="menu-overlay" onClick={handleCloseMenu} />}

        <div className={`menu ${isOpen ? "open" : ""}`}>
          <button
            type="button"
            className="close-button"
            onClick={handleCloseMenu}
            aria-label="Fechar menu"
          >
            ✕
          </button>

          <nav className="menu__nav">
            <Link to="/favoritos" onClick={handleCloseMenu}>
              Favoritos
            </Link>

            <Link to="/colecoes" onClick={handleCloseMenu}>
              Coleções
            </Link>
          </nav>
        </div>
      </>
    );
  }

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="menu-button"
          onClick={handleOpenMenu}
          aria-label="Abrir menu"
        >
          {isFilterOpen ? "←" : "☰"}
        </button>
      )}

      {isOpen && <div className="menu-overlay" onClick={handleCloseMenu} />}

      <div className={`menu ${isOpen ? "open" : ""}`}>
        <button
          type="button"
          className="close-button"
          onClick={handleCloseMenu}
          aria-label="Fechar menu"
        >
          ✕
        </button>

        <nav className="menu__nav">
          <Link to="/favoritos" onClick={handleCloseMenu}>
            Favoritos
          </Link>

          <Link to="/colecoes" onClick={handleCloseMenu}>
            Coleções
          </Link>

          <button type="button" onClick={handleOpenFilters}>
            Filtrar interesses
          </button>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
