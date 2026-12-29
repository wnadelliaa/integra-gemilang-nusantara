
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "../i18n";

// Load all service JSON files from TinaCMS content folder.
// Files are stored in the project root: content/services/
const serviceFiles = import.meta.glob(
  "../../content/services/*.json",
  {
    eager: true,
    import: "default",
  }
);

const fallbackServices = [
  {
    serviceId: "power-quality-audit",
    type: "audit",
    color: "blue",
    titleKey: "power_quality_audit",
    descriptionKey: "power_quality_description",
    order: 1,
  },
  {
    serviceId: "electrical-documentation",
    type: "documentation",
    color: "green",
    titleKey: "electrical_documentation",
    descriptionKey: "electrical_documentation_description",
    order: 2,
  },
  {
    serviceId: "maintenance",
    type: "maintenance",
    color: "orange",
    titleKey: "maintenance",
    descriptionKey: "maintenance_description",
    order: 3,
  },
  {
    serviceId: "preventive-maintenance",
    type: "preventive",
    color: "purple",
    titleKey: "preventive_maintenance",
    descriptionKey: "preventive_description",
    order: 4,
  },
  {
    serviceId: "corrective-maintenance",
    type: "corrective",
    color: "pink",
    titleKey: "corrective_maintenance",
    descriptionKey: "corrective_description",
    order: 5,
  },
  {
    serviceId: "integrated-it",
    type: "it",
    color: "teal",
    titleKey: "integrated_it",
    descriptionKey: "integrated_it_description",
    order: 6,
  },
];

const serviceStyles = {
  "power-quality-audit": {
    type: "audit",
    color: "blue",
  },
  "electrical-documentation": {
    type: "documentation",
    color: "green",
  },
  maintenance: {
    type: "maintenance",
    color: "orange",
  },
  "preventive-maintenance": {
    type: "preventive",
    color: "purple",
  },
  "corrective-maintenance": {
    type: "corrective",
    color: "pink",
  },
  "integrated-it": {
    type: "it",
    color: "teal",
  },
};

function ServiceIcon({ type }) {
  const icons = {
    audit: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="9" y="6" width="24" height="32" rx="4"
          stroke="currentColor" strokeWidth="2.5" />
        <path d="M15 15H27M15 21H27M15 27H22"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" />
        <circle cx="32" cy="32" r="8" fill="white"
          stroke="currentColor" strokeWidth="2.5" />
        <path d="M38 38L43 43" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),

    documentation: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M10 7H29L36 14V38C36 40.2 34.2 42 32 42H10C7.8 42 6 40.2 6 38V11C6 8.8 7.8 7 10 7Z"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinejoin="round" />
        <path d="M29 7V15H36M13 20H28M13 26H28"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="34" cy="34" r="7" fill="white"
          stroke="currentColor" strokeWidth="2.5" />
        <path d="M34 30V38M30 34H38"
          stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" />
      </svg>
    ),

    maintenance: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M30 9C34.8 8.2 39.2 11.2 40.5 15.8C41.3 18.6 40.7 21.5 39 23.7L29.7 14.4C31.7 12.8 32.8 10.8 32.8 8.6"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27.8 16.4L10 34.2C8.3 35.9 8.3 38.7 10 40.4C11.7 42.1 14.5 42.1 16.2 40.4L34 22.6"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" />
        <circle cx="12.8" cy="37.2" r="2.2"
          fill="currentColor" />
      </svg>
    ),

    preventive: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M24 6L39 12V22C39 31.8 32.8 38.6 24 42C15.2 38.6 9 31.8 9 22V12L24 6Z"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinejoin="round" />
        <path d="M17 24L21.5 28.5L31.5 18.5"
          stroke="currentColor" strokeWidth="2.8"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),

    corrective: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M28 8C32.5 7.3 36.8 9.8 38.5 14C39.5 16.7 39.2 19.6 37.7 22L27 11.3C28.7 10.1 29.7 8.9 30.2 7.5"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" />
        <path d="M25.8 14.2L9.5 30.5C7.5 32.5 7.5 35.7 9.5 37.7C11.5 39.7 14.7 39.7 16.7 37.7L33 21.4"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" />
        <path d="M31 31L39 39M39 31L31 39"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" />
      </svg>
    ),

    it: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="6" y="9" width="36" height="25" rx="4"
          stroke="currentColor" strokeWidth="2.5" />
        <path d="M17 41H31M24 34V41"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" />
        <path d="M13 15H35V29H13V15Z"
          stroke="currentColor" strokeWidth="2" />
        <path d="M18 22H30"
          stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" />
      </svg>
    ),
  };

  return icons[type] || icons.it;
}

function Services() {
  const { t, language } = useLanguage();
  const [selectedService, setSelectedService] = useState(null);

  const services = useMemo(() => {
    const cmsServices = Object.entries(serviceFiles).map(
      ([filePath, data]) => {
        const filename = filePath
          .split("/")
          .pop()
          .replace(".json", "");

        const serviceId = data.serviceId || filename;
        const style = serviceStyles[serviceId] || {};

        return {
          ...data,
          serviceId,
          type: style.type || data.icon || "it",
          color: style.color || "teal",
        };
      }
    );

    // Keep the existing website content visible
    // until the CMS service documents are created.
    const source =
      cmsServices.length > 0
        ? cmsServices
        : fallbackServices;

    return source
      .filter((service) => service.enabled !== false)
      .sort((a, b) => (a.order || 999) - (b.order || 999))
      .map((service, index) => ({
        ...service,
        number: String(index + 1).padStart(2, "0"),
      }));
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedService
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  const getTitle = (service) => {
    const translated = service.translations?.[language]?.title;

    if (translated) return translated;

    return service.titleKey ? t(service.titleKey) : service.serviceId;
  };

  const getDescription = (service) => {
    const translated =
      service.translations?.[language]?.description;

    if (translated) return translated;

    return service.descriptionKey
      ? t(service.descriptionKey)
      : "";
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  return (
    <>
      <section className="services">
        <div className="services-header">
          <div className="services-header-left">
            <span className="section-label">
              {t("services_label")}
            </span>

            <h2>{t("services_title")}</h2>
          </div>

          <div className="services-header-right">
            <p className="services-intro">
              {t("services_description")}
            </p>
          </div>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <button
              type="button"
              className={`service-card service-card-${service.color}`}
              key={service.serviceId}
              onClick={() => setSelectedService(service)}
            >
              <div className="service-card-top">
                <span className="service-number">
                  {service.number}
                </span>

                <div className="service-icon">
                  <ServiceIcon type={service.type} />
                </div>
              </div>

              <div className="service-card-content">
                <h3>{getTitle(service)}</h3>
                <p>{getDescription(service)}</p>
              </div>

              <span className="service-arrow">→</span>
            </button>
          ))}
        </div>
      </section>

      {selectedService && (
        <div
          className="service-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="service-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="service-modal-close"
              onClick={closeModal}
              aria-label={t("close_service_detail")}
            >
              ×
            </button>

            <div className="service-modal-header">
              <div
                className={`service-modal-icon service-modal-icon-${selectedService.color}`}
              >
                <ServiceIcon type={selectedService.type} />
              </div>

              <div>
                <span>
                  {t("service_label")} {selectedService.number}
                </span>

                <h2>{getTitle(selectedService)}</h2>
                <p>{getDescription(selectedService)}</p>
              </div>
            </div>

            <div className="service-detail-block">
              <h3>{t("service_overview")}</h3>
              <p>{getDescription(selectedService)}</p>
            </div>

            <div
              className={`service-detail-box service-detail-box-${selectedService.color}`}
            >
              <h3>{t("about_this_service")}</h3>

              <p>
                {t("service_about_prefix")}{" "}
                <strong>{getTitle(selectedService)}</strong>{" "}
                {t("service_about_suffix")}
              </p>
            </div>

            <div className="service-modal-cta">
              <div>
                <strong>{t("need_consultation")}</strong>
                <p>{t("consultation_description")}</p>
              </div>

              <a href="mailto:info@integra.co.id">
                {t("contact_us")} →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Services;
