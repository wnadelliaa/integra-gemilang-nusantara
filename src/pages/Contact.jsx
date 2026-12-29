
import { useState, useEffect } from "react";
import { useLanguage } from "../i18n";

function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;

    const timeout = window.setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, [submitted]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  const mapUrl =
    "https://www.google.com/maps?q=Jl.+Cempaka+Putih+Tengah+II+No.+20+Jakarta+Pusat+10510&output=embed";

  const directionUrl =
    "https://www.google.com/maps/dir/?api=1&destination=Jl.+Cempaka+Putih+Tengah+II+No.+20+Jakarta+Pusat+10510";

  return (
    <main className="contact-page contact-page-compact">
      <section className="contact-section">
        <div className="contact-container">

          {/* CONTACT INFORMATION */}
          <div className="contact-info">
            <div className="contact-eyebrow">
              <span>{t("contact_us")}</span>
              <i />
            </div>

            <h1 className="contact-main-title">
              {t("contact_hero_title_line1")}
              <br />
              <span>{t("contact_hero_title_line2")}</span>
            </h1>

            <p className="contact-description">
              {t("contact_hero_description")}
            </p>

            {/* CONTACT DETAILS */}
            <div className="contact-details contact-details-compact">

              <a
                href="mailto:info@integra.co.id"
                className="contact-detail"
              >
                <div className="contact-detail-icon">✉</div>
                <div>
                  <span>{t("email_address")}</span>
                  <strong>info@integra.co.id</strong>
                </div>
              </a>

              <a
                href="tel:0214210001"
                className="contact-detail"
              >
                <div className="contact-detail-icon">☎</div>
                <div>
                  <span>{t("phone_number")}</span>
                  <strong>021-4210001</strong>
                  <p>{t("contact_working_hours")}</p>
                </div>
              </a>

              <div className="contact-detail">
                <div className="contact-detail-icon">⌖</div>
                <div>
                  <span>{t("office_address")}</span>
                  <strong>
                    Jl. Cempaka Putih Tengah II No. 20,
                    <br />
                    Jakarta Pusat 10510, Indonesia
                  </strong>
                </div>
              </div>
            </div>

            {/* OFFICE MAP */}
            <div className="contact-mini-map">
              <div className="contact-mini-map-frame">
                <iframe
                  title={t("office_location_title")}
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="contact-mini-map-footer">
                <div>
                  <span>{t("our_office")}</span>
                  <strong>PT Integra Gemilang Nusantara</strong>
                </div>

                <a
                  href={directionUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("get_directions")} ↗
                </a>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="contact-form-card contact-form-card-compact">

            <div className="form-heading form-heading-compact">
              <div className="form-eyebrow">
                <span>{t("send_us_message")}</span>
                <i />
              </div>

              <h2>{t("contact_form_title")}</h2>
              <p>{t("contact_form_description")}</p>
            </div>

            {/* SUCCESS MESSAGE */}
            {submitted && (
              <div className="contact-success" role="status">
                <div>✓</div>
                <div>
                  <strong>{t("message_sent_successfully")}</strong>
                  <span>{t("message_success_description")}</span>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="contact-form-compact"
            >

              {/* NAME AND EMAIL */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">
                    {t("full_name")} <b>*</b>
                  </label>

                  <div className="input-wrapper">
                    <span>♙</span>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder={t("enter_full_name")}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    {t("email_address")} <b>*</b>
                  </label>

                  <div className="input-wrapper">
                    <span>✉</span>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder={t("contact_email_placeholder")}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* COMPANY */}
              <div className="form-group">
                <label htmlFor="contact-company">
                  {t("company_name")} <b>*</b>
                </label>

                <div className="input-wrapper">
                  <span>▣</span>
                  <input
                    id="contact-company"
                    type="text"
                    name="company"
                    placeholder={t("enter_company_name")}
                    autoComplete="organization"
                    required
                  />
                </div>
              </div>

              {/* INQUIRY AND WHATSAPP */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-need">
                    {t("inquiry_type")} <b>*</b>
                  </label>

                  <div className="input-wrapper">
                    <span>☷</span>
                    <select
                      id="contact-need"
                      name="need"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        {t("select_inquiry_type")}
                      </option>
                      <option value="Product Consultation">
                        {t("product_consultation")}
                      </option>
                      <option value="Request for Quotation">
                        {t("request_for_quotation")}
                      </option>
                      <option value="Product Order">
                        {t("product_order")}
                      </option>
                      <option value="Maintenance">
                        {t("maintenance")}
                      </option>
                      <option value="Partnership">
                        {t("partnership")}
                      </option>
                      <option value="Other">
                        {t("other")}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-whatsapp">
                    {t("whatsapp_number")}
                  </label>

                  <div className="input-wrapper">
                    <span>◉</span>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      name="whatsapp"
                      placeholder="08xxxxxxxxxx"
                      autoComplete="tel"
                    />
                  </div>
                </div>
              </div>

              {/* MESSAGE */}
              <div className="form-group">
                <label htmlFor="contact-message">
                  {t("message")} <b>*</b>
                </label>

                <div className="textarea-wrapper">
                  <span>▤</span>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder={t("contact_message_placeholder")}
                    rows="3"
                    required
                  />
                </div>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="contact-submit"
                disabled={submitted}
              >
                <span>➤</span>
                {submitted
                  ? t("message_sent")
                  : t("send_message")}
                <b>→</b>
              </button>

              {/* SECURITY */}
              <div className="form-security">
                <span>🔒</span>
                {t("contact_security_notice")}
              </div>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Contact;
