
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";

import salicru from "../assets/salicru.png";
import remingtons from "../assets/remingtons.png";
import hoppecke from "../assets/hoppecke.png";
import hwgroup from "../assets/hwgroup.png";
import circutor from "../assets/circutor.png";
import staticLogo from "../assets/static.png";

import heroproduct from "../assets/hero-product.jpg";

function Products() {
  const { t } = useLanguage();

  const brands = [
    {
      id: "salicru",
      name: "SALICRU",
      description: t("salicru_brand_description"),
      category: t("power_protection"),
      logo: salicru,
    },
    {
      id: "remingtons",
      name: "REMINGTONS",
      description: t("remingtons_brand_description"),
      category: t("power_solutions"),
      logo: remingtons,
    },
    {
      id: "hoppecke",
      name: "HOPPECKE",
      description: t("hoppecke_brand_description"),
      category: t("energy_storage"),
      logo: hoppecke,
    },
    {
      id: "hwgroup",
      name: "HWGROUP",
      description: t("hwgroup_brand_description"),
      category: t("system_monitoring"),
      logo: hwgroup,
    },
    {
      id: "static",
      name: "STATIC",
      description: t("static_brand_description"),
      category: t("technology"),
      logo: staticLogo,
    },
    {
      id: "circutor",
      name: "CIRCUTOR",
      description: t("circutor_brand_description"),
      category: t("energy_management"),
      logo: circutor,
    },
  ];

  const advantages = [
    {
      icon: "◈",
      title: t("integrated_solutions"),
      description: t("integrated_solutions_description"),
    },
    {
      icon: "✓",
      title: t("safe_and_reliable"),
      description: t("safe_and_reliable_description"),
    },
    {
      icon: "ϟ",
      title: t("efficient_and_optimal"),
      description: t("efficient_and_optimal_description"),
    },
    {
      icon: "↗",
      title: t("ready_to_grow"),
      description: t("ready_to_grow_description"),
    },
  ];

  return (
    <main className="brands-v2-page">

      {/* HERO PRODUCTS */}
      <section className="brands-v2-hero">
        <div className="brands-v2-hero-inner">

          <div className="brands-v2-copy">
            <span className="brands-v2-eyebrow">
              <i></i>
              {t("our_technology_products")}
            </span>

            <h1>
              {t("products_hero_title_line1")}
              <br />
              {t("products_hero_title_line2")}
              <br />
              <span>{t("products_hero_title_line3")}</span>
            </h1>

            <p>
              {t("products_hero_description")}
            </p>

            <div className="brands-v2-actions">
              <a
                href="#brand-list"
                className="brands-v2-button-primary"
              >
                {t("explore_brands")} <span>→</span>
              </a>

              <Link
                to="/contact"
                className="brands-v2-button-outline"
              >
                {t("contact_us")}
              </Link>
            </div>

            <div className="brands-v2-trust">
              <span className="brands-v2-trust-line"></span>
              <span>{t("integrated_technology_solutions")}</span>
            </div>
          </div>

          {/* PRODUCT IMAGE */}
          <div className="brands-v2-visual">
            <div className="brands-v2-product-image">
              <img
                src={heroproduct}
                alt={t("products_hero_image_alt")}
              />
            </div>
          </div>

        </div>

        {/* PRODUCT CATEGORIES */}
        <div className="brands-v2-hero-footer">
          <span>{t("power")}</span>
          <span>{t("energy")}</span>
          <span>{t("infrastructure")}</span>
          <span>{t("monitoring")}</span>
        </div>
      </section>

      {/* BRAND LIST */}
      <section
        className="brands-v2-list"
        id="brand-list"
      >
        <div className="brands-v2-section-heading">
          <div>
            <span className="brands-v2-section-label">
              {t("our_products")}
            </span>

            <h2>
              {t("explore_our")}
              <span> {t("technology_brands")}</span>
            </h2>
          </div>

          <p>
            {t("products_section_description")}
          </p>
        </div>

        {/* BRAND CARDS */}
        <div className="brands-v2-grid">
          {brands.map((brand, index) => (
            <Link
              key={brand.id}
              to={`/products/brand/${brand.id}`}
              className="brands-v2-card"
            >
              <div className="brands-v2-card-top">
                <span className="brands-v2-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="brands-v2-card-arrow">
                  ↗
                </span>
              </div>

              <div className="brands-v2-logo">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                />
              </div>

              <div className="brands-v2-card-content">
                <span className="brands-v2-category">
                  {brand.category}
                </span>

                <h3>{brand.name}</h3>

                <p>{brand.description}</p>

                <span className="brands-v2-card-link">
                  {t("explore_brand")} <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="brands-v2-cta">
        <div>
          <span>{t("lets_work_together")}</span>

          <h2>
            {t("ready_to_build")}
            <br />
            {t("something_better")}
          </h2>

          <p>
            {t("products_cta_description")}
          </p>
        </div>

        <Link to="/contact">
          {t("talk_to_our_team")} <span>→</span>
        </Link>
      </section>

    </main>
  );
}

export default Products;
