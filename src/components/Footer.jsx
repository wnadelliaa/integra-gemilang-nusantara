
import { Link } from "react-router-dom"
import { useLanguage } from "../i18n"
import integra from "../assets/integra.png"

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src={integra} alt="INTEGRA" />
          </Link>

          <p className="footer-tagline">
            {t("footer_tagline")}
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">◎</a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>{t("quick_links")}</h3>

          <Link to="/about">{t("about")}</Link>
          <Link to="/products">{t("products")}</Link>
          <Link to="/contact">{t("contact")}</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>{t("footer_contact")}</h3>

          <div className="footer-contact-item">
            <span className="footer-contact-icon">✉</span>
            <p>info@integra.co.id</p>
          </div>

          <div className="footer-contact-item">
            <span className="footer-contact-icon">☎</span>
            <p>021-4210001</p>
          </div>

          <div className="footer-contact-item">
            <span className="footer-contact-icon">⌖</span>
            <p>
              Jl. Cempaka Putih Tengah II No. 20,
              Central Jakarta 10510, Indonesia
            </p>
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <span>
          © 2026 Integra. {t("all_rights")}
        </span>

        <div className="footer-bottom-links">
          <a href="#">{t("privacy_policy")}</a>

          <span className="footer-bottom-divider">
            |
          </span>

          <a href="#">{t("terms")}</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
