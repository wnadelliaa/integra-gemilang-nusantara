
import { Link } from "react-router-dom"
import { useLanguage } from "../i18n"

function CTA() {
  const { t } = useLanguage()

  return (
    <section className="cta-section">
      <div className="cta-content">
        <span>
          {t("cta_label")}
        </span>

        <h2>
          {t("cta_title")}
        </h2>

        <p>
          {t("cta_description")}
        </p>

        <Link to="/contact">
          {t("contact_us")} →
        </Link>
      </div>
    </section>
  )
}

export default CTA
