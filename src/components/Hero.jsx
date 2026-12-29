
import { useState, useEffect } from "react";
import { useLanguage } from "../i18n";
import { Link } from "react-router-dom";

import heroSlide1 from "../assets/hero1.png";
import heroSlide2 from "../assets/hero2.png";

import "./Hero.css";

function Hero() {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      image: heroSlide1,
      alt: "Industrial power protection and UPS equipment",
    },
    {
      image: heroSlide2,
      alt: "Modern industrial electrical control room",
    },
  ];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  const previousSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) =>
      (current + 1) % slides.length
    );
  };

  return (
    <section className="hero-v3">

      <div className="hero-v3-inner">

        {/* LEFT CONTENT */}
        <div className="hero-v3-content">

          <span className="hero-v3-label">
            {t("hero_label")}
          </span>

          <h1>
            {t("hero_title_line1")}
            <span>{t("hero_title_line2")}</span>
            {t("hero_title_line3")}
          </h1>

          <p className="hero-v3-description">
            {t("hero_description")}
          </p>

          <div className="hero-v3-buttons">
            <a href="/#services" className="hero-v3-primary">
              {t("our_services")}
              <span>→</span>
            </a>

            <Link to="/contact" className="hero-v3-secondary">
              {t("contact_us")}
            </Link>
          </div>

          {/* STATISTICS */}
          <div className="hero-v3-stats">

            <div>
              <strong>100+</strong>
              <span>{t("trusted_clients")}</span>
            </div>

            <div>
              <strong>2+</strong>
              <span>{t("years_experience")}</span>
            </div>

            <div>
              <strong>50+</strong>
              <span>{t("projects_completed")}</span>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE SLIDER */}
        <div className="hero-v3-visual">

          <div className="hero-v3-slider">

            {slides.map((slide, index) => (
              <div
                className={`hero-v3-slide ${
                  activeSlide === index ? "active" : ""
                }`}
                key={index}
                aria-hidden={activeSlide !== index}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                />
              </div>
            ))}

            {/* PREVIOUS BUTTON */}
            <button
              type="button"
              className="hero-v3-arrow hero-v3-prev"
              onClick={previousSlide}
              aria-label="Previous image"
            >
              ‹
            </button>

            {/* NEXT BUTTON */}
            <button
              type="button"
              className="hero-v3-arrow hero-v3-next"
              onClick={nextSlide}
              aria-label="Next image"
            >
              ›
            </button>

          </div>

          {/* SLIDER INDICATORS */}
          <div className="hero-v3-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`hero-v3-dot ${
                  activeSlide === index ? "active" : ""
                }`}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index}
              />
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}

export default Hero;
