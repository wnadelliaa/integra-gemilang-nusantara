
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";

import aboutHero from "../assets/hero-about.jpg";
import ISO45001 from "../assets/iso45001.png";
import ISO9001 from "../assets/iso9001.png";
import ISO14001 from "../assets/iso14001.png";

function About() {
  const { t } = useLanguage();

  return (
    <main className="about-page">

      {/* HERO ABOUT US */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-label">
            {t("about_hero_label")}
          </span>

          <h1>
            {t("about_hero_title")}
          </h1>

          <p>
            {t("about_hero_description")}
          </p>

          <Link to="/contact" className="primary-button">
            {t("discover_integra")} →
          </Link>
        </div>

        <div className="about-hero-visual">
          <div className="about-hero-image">
            <img
              src={aboutHero}
              alt={t("about_hero_image_alt")}
            />
          </div>
        </div>
      </section>

      {/* ABOUT INTEGRA + VISION AND MISSION */}
      <section className="about-company">

        {/* LEFT: ABOUT INTEGRA */}
        <div className="about-company-content">
          <span className="section-label">
            {t("about_company_label")}
          </span>

          <h2>
            {t("about_company_title")}
          </h2>

          <p>
            {t("about_company_description")}
          </p>

          <p>
            {t("about_company_description_2")}
          </p>

          <div className="about-benefits">
            <div className="about-benefit">
              <span>✦</span>
              <strong>{t("about_benefit_1_title")}</strong>
            </div>

            <div className="about-benefit">
              <span>◈</span>
              <strong>{t("about_benefit_2_title")}</strong>
            </div>

            <div className="about-benefit">
              <span>✓</span>
              <strong>{t("about_benefit_3_title")}</strong>
            </div>
          </div>
        </div>

        {/* RIGHT: VISION AND MISSION */}
        <div className="about-vision-mission">

          {/* VISION */}
          <div className="vision-card">
            <div className="vision-icon">◎</div>

            <div className="vision-content">
              <span>{t("vision_label")}</span>

              <h3>
                {t("vision_title")}
              </h3>

              <div className="card-line"></div>

              <p>
                {t("vision_description")}
              </p>
            </div>
          </div>

          {/* MISSION */}
          <div className="mission-card">
            <div className="mission-icon">⚑</div>

            <div className="mission-content">
              <span>{t("mission_label")}</span>

              <h3>
                {t("mission_title")}
              </h3>

              <div className="card-line"></div>

              <div className="mission-list">

                <div className="mission-item">
                  <div className="mission-number">01</div>
                  <p>{t("mission_1")}</p>
                </div>

                <div className="mission-item">
                  <div className="mission-number">02</div>
                  <p>{t("mission_2")}</p>
                </div>

                <div className="mission-item">
                  <div className="mission-number">03</div>
                  <p>{t("mission_3")}</p>
                </div>

                <div className="mission-item">
                  <div className="mission-number">04</div>
                  <p>{t("mission_4")}</p>
                </div>

                <div className="mission-item">
                  <div className="mission-number">05</div>
                  <p>{t("mission_5")}</p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="about-certifications">

        <div className="certification-item">
          <img
            src={ISO45001}
            alt={t("iso_45001")}
          />
        </div>

        <div className="certification-divider"></div>

        <div className="certification-item">
          <img
            src={ISO14001}
            alt={t("iso_14001")}
          />
        </div>

        <div className="certification-divider"></div>

        <div className="certification-item">
          <img
            src={ISO9001}
            alt={t("iso_9001")}
          />
        </div>

      </section>

    </main>
  );
}

export default About;
