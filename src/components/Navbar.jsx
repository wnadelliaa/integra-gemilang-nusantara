
import { Link } from "react-router-dom"
import { useState } from "react"
import integra from "../assets/integra.png"
import { useLanguage } from "../i18n"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, setLanguage } = useLanguage()

  const closeMenu = () => setMenuOpen(false)
  const isId = language === "id"

  return (
    <nav className="navbar">

      {/* LOGO */}

      <Link to="/" className="logo" onClick={closeMenu}>
        <img src={integra} alt="INTEGRA" />
      </Link>

      {/* DESKTOP NAVIGATION */}

      <div className="nav-menu">

        <Link to="/about">
          {isId ? "Tentang Kami" : "About Us"}
        </Link>

        <Link to="/products">
          {isId ? "Produk" : "Products"}
        </Link>

        <Link to="/contact">
          {isId ? "Hubungi Kami" : "Contact Us"}
        </Link>

        {/* LANGUAGE SWITCHER */}

        <div
          className="language-switch"
          role="group"
          aria-label="Select language"
        >
          <button
            type="button"
            className={isId ? "active" : ""}
            onClick={() => setLanguage("id")}
            aria-pressed={isId}
          >
            ID
          </button>

          <span aria-hidden="true">|</span>

          <button
            type="button"
            className={!isId ? "active" : ""}
            onClick={() => setLanguage("en")}
            aria-pressed={!isId}
          >
            EN
          </button>
        </div>

      </div>

      {/* MOBILE MENU BUTTON */}

      <button
        className="mobile-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {/* MOBILE NAVIGATION */}

      {menuOpen && (
        <div className="mobile-menu">

          <Link to="/about" onClick={closeMenu}>
            {isId ? "Tentang Kami" : "About Us"}
          </Link>

          <Link to="/products" onClick={closeMenu}>
            {isId ? "Produk" : "Products"}
          </Link>

          <Link to="/contact" onClick={closeMenu}>
            {isId ? "Hubungi Kami" : "Contact Us"}
          </Link>

          {/* MOBILE LANGUAGE SWITCHER */}

          <div className="language-switch mobile-language">

            <button
              type="button"
              className={isId ? "active" : ""}
              onClick={() => setLanguage("id")}
            >
              ID
            </button>

            <span aria-hidden="true">|</span>

            <button
              type="button"
              className={!isId ? "active" : ""}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>

          </div>

        </div>
      )}

    </nav>
  )
}

export default Navbar
