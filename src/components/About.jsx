
import { useLanguage } from "../i18n"

function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="about">
      <div className="about-container">

        <div className="about-title">
          <p className="section-label">
            {t("about_label")}
          </p>

          <h2>
            Integra Gemilang
            <br />
            Nusantara
          </h2>
        </div>

        <div className="about-content">
          <p>
            {t("about_description_1")}
          </p>

          <p>
            {t("about_description_2")}
          </p>
        </div>

      </div>
    </section>
  )
}

export default About
