
import { Link } from "react-router-dom"
import { useLanguage } from "../i18n"

import salicruLogo from "../assets/salicru.png"
import remingtonsLogo from "../assets/remingtons.png"

function ProductsPreview() {
  const { t } = useLanguage()

  const brands = [
    {
      name: "SALICRU",
      type: t("technology_brand"),
      description: t("salicru_description"),
      logo: salicruLogo,
      link: "/products/brand/salicru",
      className: "salicru-brand",
    },
    {
      name: "REMINGTONS",
      type: t("power_solutions_brand"),
      description: t("remingtons_description"),
      logo: remingtonsLogo,
      link: "/products/brand/remingtons",
      className: "remingtons-brand",
    },
    {
      name: t("explore_our_brands"),
      type: t("brand_portfolio"),
      description: t("brand_portfolio_description"),
      logo: null,
      link: "/products",
      className: "explore-brand",
    },
  ]

  return (
    <section className="products-section">
      <div className="section-heading">
        <div>
          <span className="section-label">
            {t("our_brands")}
          </span>

          <h2>
            {t("technology_partners_title")}
          </h2>
        </div>

        <Link to="/products" className="view-all">
          {t("view_all_brands")} →
        </Link>
      </div>

      <div className="brands-row">
        {brands.map((brand) => (
          <Link
            to={brand.link}
            className={`brand-item ${brand.className}`}
            key={brand.className}
          >
            <div className="brand-logo-area">
              {brand.logo ? (
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="brand-logo"
                />
              ) : (
                <div className="explore-logo">
                  <span>+</span>
                </div>
              )}
            </div>

            <div className="brand-info">
              <span className="brand-type">
                {brand.type}
              </span>

              <h3>{brand.name}</h3>

              <p>{brand.description}</p>

              <span className="brand-link">
                {brand.logo
                  ? t("explore_brand")
                  : t("view_all_brands")}

                <span className="brand-arrow">
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ProductsPreview
