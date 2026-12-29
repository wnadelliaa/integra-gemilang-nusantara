
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { useLanguage } from "../i18n";
import { products } from "../data/product-catalog";
import "./ProductModal.css";

import remingtons from "../assets/remingtons.png";
import salicru from "../assets/salicru.png";
import hoppecke from "../assets/hoppecke.png";
import hwgroup from "../assets/hwgroup.png";
import circutor from "../assets/circutor.png";
import staticPower from "../assets/static.png";

function BrandProducts() {
  const { t } = useLanguage();
  const { brandId } = useParams();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // =====================================
  // BRAND CONFIGURATION
  // =====================================

  const brandConfig = {
    remingtons: {
      name: "REMINGTONS",
      tagline: (
        <>
          {t("brand_remingtons_tagline_1")}
          <br />
          <span>{t("brand_remingtons_tagline_2")}</span>
        </>
      ),
      description:
        t("brand_remingtons_description"),
      logo: remingtons,
      benefits: [
        { icon: "◇", title: t("benefit_reliable"), subtitle: t("benefit_performance") },
        { icon: "⚙", title: t("benefit_high"), subtitle: t("benefit_efficiency") },
        { icon: "◈", title: t("benefit_wide_range"), subtitle: t("benefit_of_solutions") },
        { icon: "⌁", title: t("benefit_industrial"), subtitle: t("benefit_applications") },
      ],
    },

    salicru: {
      name: "SALICRU",
      tagline: (
        <>
          {t("brand_salicru_tagline_1")}
          <br />
          <span>{t("brand_salicru_tagline_2")}</span>
        </>
      ),
      description:
        t("brand_salicru_description"),
      logo: salicru,
      benefits: [
        { icon: "◇", title: t("benefit_reliable"), subtitle: t("benefit_power") },
        { icon: "⚡", title: t("benefit_energy"), subtitle: t("benefit_efficiency") },
        { icon: "◈", title: t("benefit_advanced"), subtitle: t("benefit_technology") },
        { icon: "⌁", title: t("benefit_wide_range"), subtitle: t("benefit_applications") },
      ],
    },

    hoppecke: {
      name: "HOPPECKE",
      tagline: (
        <>
          {t("brand_hoppecke_tagline_1")}
          <br />
          <span>{t("brand_hoppecke_tagline_2")}</span>
        </>
      ),
      description:
        t("brand_hoppecke_description"),
      logo: hoppecke,
      benefits: [
        { icon: "◇", title: t("benefit_innovative"), subtitle: t("benefit_solutions") },
        { icon: "⚙", title: t("benefit_high"), subtitle: t("benefit_performance") },
        { icon: "◈", title: t("benefit_reliable"), subtitle: t("benefit_energy") },
        { icon: "⌁", title: t("benefit_industrial"), subtitle: t("benefit_applications") },
      ],
    },

    hwgroup: {
      name: "HWGROUP",
      tagline: (
        <>
          {t("brand_hwgroup_tagline_1")}
          <br />
          <span>{t("brand_hwgroup_tagline_2")}</span>
        </>
      ),
      description:
        t("brand_hwgroup_description"),
      logo: hwgroup,
      benefits: [
        { icon: "◇", title: t("benefit_system"), subtitle: t("benefit_monitoring") },
        { icon: "⚙", title: t("benefit_performance"), subtitle: t("benefit_tracking") },
        { icon: "◈", title: t("benefit_system"), subtitle: t("benefit_visibility") },
        { icon: "⌁", title: t("benefit_smart"), subtitle: t("benefit_management") },
      ],
    },

    static: {
      name: "STATIC POWER",
      tagline: (
        <>
          {t("brand_static_tagline_1")}
          <br />
          <span>{t("brand_static_tagline_2")}</span>
        </>
      ),
      description:
        t("brand_static_description"),
      logo: staticPower,
      benefits: [
        { icon: "◇", title: t("benefit_reliable"), subtitle: t("benefit_solutions") },
        { icon: "⚙", title: t("benefit_power"), subtitle: t("benefit_systems") },
        { icon: "◈", title: t("benefit_reliable"), subtitle: t("benefit_technology") },
        { icon: "⌁", title: t("benefit_modern"), subtitle: t("benefit_infrastructure") },
      ],
    },

    circutor: {
      name: "CIRCUTOR",
      tagline: (
        <>
          {t("brand_circutor_tagline_1")}
          <br />
          <span>{t("brand_circutor_tagline_2")}</span>
        </>
      ),
      description:
        t("brand_circutor_description"),
      logo: circutor,
      benefits: [
        { icon: "⚡", title: t("benefit_energy"), subtitle: t("benefit_efficiency") },
        { icon: "◇", title: t("benefit_power"), subtitle: t("benefit_monitoring") },
        { icon: "◈", title: t("benefit_electrical"), subtitle: t("benefit_measurement") },
        { icon: "⌁", title: t("benefit_energy"), subtitle: t("benefit_management") },
      ],
    },
  };

  // =====================================
  // BRAND SETTINGS
  // =====================================

  const normalizedBrandId = brandId?.toLowerCase();
  const currentBrand = brandConfig[normalizedBrandId];

  const brandColors = {
    hwgroup: {
      primary: "#0755A5",
      accent: "#4A9BE8",
      soft: "#EAF3FF",
    },

    static: {
      primary: "#C82035",
      accent: "#343434",
      soft: "#F0F0F0",
    },
  };

  const currentColors = brandColors[normalizedBrandId];

  // =====================================
  // BRAND NOT FOUND
  // =====================================

  if (!currentBrand) {
    return (
      <main className="brand-page">
        <section className="product-empty">
          <div>⚠</div>
          <h3>{t("brand_not_found")}</h3>
          <p>{t("brand_unavailable")}</p>
          <Link to="/products">← {t("back_to_products")}</Link>
        </section>
      </main>
    );
  }

  // =====================================
  // PRODUCT FILTERING
  // =====================================

  const brandProducts = products.filter(
    (product) =>
      product.brand?.toLowerCase() === currentBrand.name.toLowerCase()
  );

  const uniqueCategories = [
    ...new Set(
      brandProducts.map((product) => product.category).filter(Boolean)
    ),
  ];

  const categories = [
    { label: t("all"), value: "All" },
    ...uniqueCategories.map((category) => ({
      label: category,
      value: category,
    })),
  ];

  const filteredProducts = brandProducts.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const searchText = [
      product.name,
      product.brand,
      product.category,
      product.shortDescription,
      product.description,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return matchesCategory && searchText.includes(searchQuery.toLowerCase());
  });

  // =====================================
  // MODAL FUNCTIONS
  // =====================================

  const resetFilter = () => {
    setSearchQuery("");
    setActiveCategory("All");
  };

  const closeModal = () => setSelectedProduct(null);

  // =====================================
  // MAIN RENDER
  // =====================================

  return (
    <main className={`brand-page brand-page-${normalizedBrandId}`}>

      {/* =====================================
          BRAND COLOR THEMES
      ===================================== */}

      <style>{`
        .brand-page-hwgroup {
          min-height: 100vh;
          background: linear-gradient(135deg, #EAF3FF, #F5F9FF, #FFFFFF) !important;
        }

        .brand-page-hwgroup .brand-highlight {
          background: linear-gradient(135deg, #EAF3FF, #D7E9FF, #F5F9FF) !important;
        }

        .brand-page-hwgroup .brand-title,
        .brand-page-hwgroup .brand-highlight-content h2 span,
        .brand-page-hwgroup .brand-benefit > span,
        .brand-page-hwgroup .brand-section-label,
        .brand-page-hwgroup .all-products-heading h2 span {
          color: #0755A5 !important;
        }

        .brand-page-hwgroup .brand-badge {
          color: #0755A5 !important;
          background: #DCEBFF !important;
        }

        .brand-page-hwgroup .brand-primary-button,
        .brand-page-hwgroup .product-filter-tabs button.active {
          color: #FFFFFF !important;
          background: #0755A5 !important;
          border-color: #0755A5 !important;
        }

        .brand-page-hwgroup .brand-logo-card {
          border: 1px solid #B8D7F7 !important;
          background: linear-gradient(135deg, #DCEBFF, #FFFFFF) !important;
        }

        .brand-page-static {
          min-height: 100vh;
          background: linear-gradient(135deg, #EEEEEE, #F8F8F8, #FCEBED) !important;
        }

        .brand-page-static .brand-highlight {
          background: linear-gradient(135deg, #EEEEEE, #F8F8F8, #FCEBED) !important;
        }

        .brand-page-static .brand-title,
        .brand-page-static .brand-highlight-content h2 span,
        .brand-page-static .brand-benefit > span,
        .brand-page-static .brand-section-label,
        .brand-page-static .all-products-heading h2 span {
          color: #C82035 !important;
        }

        .brand-page-static .brand-badge {
          color: #C82035 !important;
          background: #E5E5E5 !important;
        }

        .brand-page-static .brand-primary-button,
        .brand-page-static .product-filter-tabs button.active {
          color: #FFFFFF !important;
          background: #C82035 !important;
          border-color: #C82035 !important;
        }

        .brand-page-static .brand-logo-card {
          border: 1px solid #D0D0D0 !important;
          background: linear-gradient(135deg, #E5E5E5, #FFFFFF) !important;
        }

        .brand-page-static .brand-benefit {
          border-color: #D0D0D0;
        }
      `}</style>

      {/* =====================================
          BRAND HERO SECTION
      ===================================== */}

      <section className="brand-highlight">

        <div className="brand-highlight-content">

          <span className="brand-badge">
            {t("brand_highlight")}
          </span>

          <h1
            className={`brand-title brand-title-${normalizedBrandId}`}
            style={currentColors ? { color: currentColors.primary } : undefined}
          >
            {currentBrand.name}
          </h1>

          <h2>{currentBrand.tagline}</h2>

          <p>{currentBrand.description}</p>

          <div className="brand-benefits">

            {currentBrand.benefits.map((benefit, index) => (
              <div className="brand-benefit" key={index}>

                <span
                  style={
                    currentColors
                      ? { color: currentColors.primary }
                      : undefined
                  }
                >
                  {benefit.icon}
                </span>

                <div>
                  <strong>{benefit.title}</strong>
                  <small>{benefit.subtitle}</small>
                </div>

              </div>
            ))}

          </div>

          <div className="brand-highlight-buttons">

            <Link
              to="/contact"
              className="brand-primary-button"
              style={
                currentColors
                  ? {
                      backgroundColor: currentColors.primary,
                      borderColor: currentColors.primary,
                    }
                  : undefined
              }
            >
              {t("request_consultation")} →
            </Link>

            <a href="#all-products" className="brand-secondary-button">
              {t("explore_all_products")} →
            </a>

          </div>

        </div>

        <div className="brand-highlight-visual">

          <div
            className="brand-logo-card"
            style={
              normalizedBrandId === "static"
                ? {
                    background: "linear-gradient(135deg, #E5E5E5, #FFFFFF)",
                    border: "1px solid #D0D0D0",
                  }
                : undefined
            }
          >
            <img
              src={currentBrand.logo}
              alt={`${currentBrand.name} logo`}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>

        </div>

      </section>

      {/* =====================================
          {t("all_products_label")} SECTION
      ===================================== */}

      <section className="brand-all-products" id="all-products">

        <div className="all-products-heading">

          <div>

            <span
              className="brand-section-label"
              style={currentColors ? { color: currentColors.primary } : undefined}
            >
              {t("all_products_label")}
            </span>

            <h2>
              {t("all_products_heading")}{" "}
              <span
                style={currentColors ? { color: currentColors.primary } : undefined}
              >
                {currentBrand.name}.
              </span>
            </h2>

            <p>
              {t("find_solutions")}
            </p>

          </div>

          <div className="product-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder={`${t("search")} ${currentBrand.name} ${t("products").toLowerCase()}...`}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>

        </div>

        {/* CATEGORY FILTER */}

        <div className="product-filter-tabs">

          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              className={activeCategory === category.value ? "active" : ""}
              onClick={() => setActiveCategory(category.value)}
            >
              {category.label}
            </button>
          ))}

        </div>

        <div className="product-result-info">

          <span>
            {filteredProducts.length} {t("products")}
          </span>

          {searchQuery && (
            <span>
              {t("search_results_for")} "{searchQuery}"
            </span>
          )}

        </div>

        {/* PRODUCT GRID */}

        {filteredProducts.length > 0 ? (

          <div className="all-products-grid">

            {filteredProducts.map((product) => (

              <div
                key={product.id}
                className="all-product-card"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProduct(product)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedProduct(product);
                  }
                }}
              >

                <div className="all-product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                </div>

                <div className="all-product-content">

                  <span>{product.category}</span>

                  <h3>{product.name}</h3>

                  <p>
                    {product.shortDescription || product.description}
                  </p>

                  <strong className="all-product-view-details">
                    {t("view_details")} →
                  </strong>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="product-empty">

            <div>◌</div>

            <h3>
              {searchQuery || activeCategory !== "All"
                ? t("no_products_found")
                : `${currentBrand.name} ${t("brand_products_unavailable")}`}
            </h3>

            <p>
              {searchQuery || activeCategory !== "All"
                ? t("change_search_or_category")
                : `${t("no_brand_products")} ${currentBrand.name}.`}
            </p>

            <button type="button" onClick={resetFilter}>
              {t("reset_filters")}
            </button>

          </div>

        )}

      </section>

      {/* =====================================
          PRODUCT DETAIL MODAL
          HORIZONTAL COMPACT LAYOUT
      ===================================== */}

      {selectedProduct && (

        <div
          className="product-modal-overlay"
          onClick={closeModal}
        >

          <section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProduct.name} details`}
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className="product-modal-close"
              onClick={closeModal}
              aria-label={t("close_product_details")}
            >
              ×
            </button>

            {/* LEFT COLUMN: PRODUCT IMAGE */}

            <div className="product-modal-image">

              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

            </div>

            {/* CENTER COLUMN: PRODUCT INFORMATION */}

            <div className="product-modal-content">

              <span className="product-modal-category">
                {selectedProduct.category}
              </span>

              <h2>{selectedProduct.name}</h2>

              <p>
                {selectedProduct.shortDescription ||
                  selectedProduct.description}
              </p>

              {/* PRODUCT SPECIFICATIONS */}

              {Object.keys(selectedProduct.specifications || {}).length > 0 && (

                <div className="product-modal-specs">

                  {Object.entries(selectedProduct.specifications).map(
                    ([key, value]) => (

                      <div className="product-modal-spec" key={key}>
                        <span>{key}</span>
                        <strong>{value || "—"}</strong>
                      </div>

                    )
                  )}

                </div>

              )}

              {/* PRODUCT ACTIONS */}

              <div className="product-modal-actions">

                <Link
                  to="/contact"
                  state={{ productName: selectedProduct.name }}
                  className="secondary-button"
                >
                  {t("inquire_order")} →
                </Link>

                <button
                  type="button"
                  className="product-modal-secondary"
                  onClick={closeModal}
                >
                  {t("close")}
                </button>

              </div>

            </div>

            {/* RIGHT COLUMN: FEATURES AND APPLICATIONS */}

            <div className="product-modal-side">

              {/* FEATURE GROUPS */}

              {selectedProduct.featureGroups?.length > 0 ? (

                <div className="product-modal-features">

                  <h3>{t("product_features")}</h3>

                  {selectedProduct.featureGroups.map((group, groupIndex) => (

                    <div key={groupIndex}>

                      <strong>{group.title}</strong>

                      <ul>
                        {group.items.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>

                    </div>

                  ))}

                </div>

              ) : selectedProduct.features?.length > 0 ? (

                <div className="product-modal-features">

                  <h3>{t("product_features")}</h3>

                  <ul>
                    {selectedProduct.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>

                </div>

              ) : null}

              {/* PRODUCT APPLICATIONS */}

              {selectedProduct.applications?.length > 0 && (

                <div className="product-modal-features">

                  <h3>{t("product_applications")}</h3>

                  <ul>
                    {selectedProduct.applications.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>

                </div>

              )}

            </div>

          </section>

        </div>

      )}

    </main>
  );
}

export default BrandProducts;
