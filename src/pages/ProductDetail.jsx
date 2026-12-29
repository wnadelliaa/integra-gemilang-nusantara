
import { Link, useParams } from "react-router-dom";
import { products } from "../data/product-catalog";
import { useLanguage } from "../i18n";

import remingtons from "../assets/remingtons.png";
import salicru from "../assets/salicru.png";

function ProductDetail() {
  const { id } = useParams();
  const { t, language } = useLanguage();

  // FIND PRODUCT
  const product = products.find((item) => item.id === id);

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <main className="product-not-found">
        <span className="section-label">
          {t("products")}
        </span>

        <h1>{t("product_not_found")}</h1>

        <p>{t("product_unavailable_description")}</p>

        <Link to="/products" className="primary-button">
          ← {t("back_to_products")}
        </Link>
      </main>
    );
  }

  // BRAND LOGO
  const brandLogos = {
    remingtons,
    salicru,
  };

  const brandKey = product.brand?.toLowerCase();
  const brandLogo = brandLogos[brandKey];
  const brandName = product.brand || "Brand";

  // LOCALIZED PRODUCT DATA
  const localizedProduct =
    language === "id" && product.translations?.id
      ? {
          ...product,
          ...product.translations.id,
          specifications:
            product.translations.id.specifications ||
            product.specifications,
          features:
            product.translations.id.features ||
            product.features,
          featureGroups:
            product.translations.id.featureGroups ||
            product.featureGroups,
          applications:
            product.translations.id.applications ||
            product.applications,
        }
      : product;

  return (
    <main className="product-detail-page">

      {/* PRODUCT HERO */}
      <section className="product-detail-hero">
        <div className="product-detail-info">

          {/* BACK TO BRAND */}
          <Link
            to={`/products/brand/${brandName.toLowerCase()}`}
            className="back-product"
          >
            ← {t("back_to_brand")} {brandName}
          </Link>

          {/* BRAND LOGO */}
          <div className="product-brand-logo">
            {brandLogo ? (
              <img
                src={brandLogo}
                alt={`${brandName} logo`}
              />
            ) : (
              <span>{brandName}</span>
            )}
          </div>

          {/* CATEGORY */}
          <span className="product-detail-category">
            {localizedProduct.category}
          </span>

          {/* PRODUCT NAME */}
          <h1>{localizedProduct.name}</h1>

          {/* DESCRIPTION */}
          <p className="product-detail-description">
            {localizedProduct.shortDescription ||
              localizedProduct.description}
          </p>

          {/* BUTTONS */}
          <div className="product-detail-buttons">
            <a
              href="#specifications"
              className="primary-button"
            >
              {t("view_specifications")} ↓
            </a>

            <Link
              to="/contact"
              state={{ productName: localizedProduct.name }}
              className="secondary-button"
            >
              {t("inquire_order")} →
            </Link>
          </div>
        </div>

        {/* PRODUCT IMAGE */}
        <div className="product-detail-visual">
          <div className="product-detail-image">
            <img
              src={localizedProduct.image}
              alt={localizedProduct.name}
            />
          </div>

          {/* FLOATING CARD */}
          <div className="product-floating-label">
            <span>{brandName}</span>

            <strong>
              {t("reliable_power")}
              <br />
              {t("critical_applications")}
            </strong>
          </div>
        </div>
      </section>

      {/* PRODUCT INFORMATION */}
      <section
        className="product-information"
        id="specifications"
      >
        <div className="product-information-inner">

          {/* TECHNICAL SPECIFICATIONS */}
          <div className="product-specifications">
            <div className="product-features-heading">
              <div>
                <span className="section-label">
                  {t("technical_specifications")}
                </span>

                <h2>
                  {t("product")}
                  <br />
                  <span>{t("specifications")}</span>
                </h2>
              </div>

              <p>
                {t("technical_information_about")}{" "}
                <strong>{localizedProduct.name}</strong>{" "}
                {t("technical_information_description")}
              </p>
            </div>

            {/* SPECIFICATION CARDS */}
            <div className="product-feature-grid">
              {Object.entries(
                localizedProduct.specifications || {}
              ).map(([key, value]) => (
                <div
                  className="product-feature-card"
                  key={key}
                >
                  <div className="feature-icon">
                    ◈
                  </div>

                  <div>
                    <span>{key}</span>

                    <strong>
                      {value || "—"}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DIVIDER */}
          <div className="product-information-divider"></div>

          {/* KEY FEATURES */}
          <div className="product-highlights">
            <div className="product-highlights-heading">
              <span className="section-label">
                {t("key_features")}
              </span>

              <h2>
                {t("designed_for")}
                <br />
                <span>{t("reliable_performance")}</span>
              </h2>

              <p>
                {localizedProduct.name}{" "}
                {t("product_features_description")}
              </p>
            </div>

            {/* FEATURES */}
            <div className="product-feature-content">

              {/* FEATURE GROUPS */}
              {localizedProduct.featureGroups ? (
                <div className="product-feature-groups">
                  {localizedProduct.featureGroups.map(
                    (group, groupIndex) => (
                      <div
                        className="product-feature-group"
                        key={groupIndex}
                      >
                        <h3>{group.title}</h3>

                        <div className="product-features-list">
                          {group.items.map((feature, index) => (
                            <div
                              className="product-feature-list-item"
                              key={index}
                            >
                              <span className="feature-check">
                                ✓
                              </span>

                              <span className="feature-text">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <div className="product-features-list">
                  {localizedProduct.features?.map(
                    (feature, index) => (
                      <div
                        className="product-feature-list-item"
                        key={index}
                      >
                        <span className="feature-check">
                          ✓
                        </span>

                        <span className="feature-text">
                          {feature}
                        </span>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT APPLICATIONS */}
      {localizedProduct.applications?.length > 0 && (
        <section className="product-applications">
          <div className="product-applications-inner">
            <div>
              <span className="section-label">
                {t("applications")}
              </span>

              <h2>
                {t("suitable_for")}
                <br />
                <span>{t("various_applications")}</span>
              </h2>
            </div>

            <div className="product-applications-list">
              {localizedProduct.applications.map(
                (application, index) => (
                  <div
                    className="product-application-item"
                    key={index}
                  >
                    <span>✓</span>
                    <p>{application}</p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      )}

      {/* ORDER CTA */}
      <section
        className="product-detail-cta"
        id="order"
      >
        <div>
          <span>
            {t("interested_in_this_product")}
          </span>

          <h2>
            {t("interested_in")}{" "}
            {localizedProduct.name}?
          </h2>

          <p>
            {t("contact_for_product_information")}
          </p>
        </div>

        <Link
          to="/contact"
          state={{ productName: localizedProduct.name }}
        >
          {t("request_a_quote")} →
        </Link>
      </section>
    </main>
  );
}

export default ProductDetail;
