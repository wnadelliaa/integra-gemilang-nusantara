
import { useLanguage } from "../i18n";

function Contact() {
  const { t } = useLanguage();

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">

        {/* CONTACT INFORMATION */}
        <div className="contact-text">
          <p className="section-label">
            {t("contact_us")}
          </p>

          <h2>
            {t("contact_title_line1")}
            <br />
            {t("contact_title_line2")}
          </h2>

          <p>
            {t("contact_description")}
          </p>
        </div>

        {/* CONTACT FORM */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label htmlFor="contact-name">
              {t("full_name")}
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder={t("enter_full_name")}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">
              {t("email_address")}
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder={t("contact_email_placeholder")}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">
              {t("message")}
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder={t("contact_message_placeholder")}
              required
            />
          </div>

          <button type="submit" className="form-button">
            {t("send_message")} →
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;
