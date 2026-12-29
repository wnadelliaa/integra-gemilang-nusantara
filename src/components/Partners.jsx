
import circutor from "../assets/circutor.png"
import remingtons from "../assets/remingtons.png"
import salicru from "../assets/salicru.png"
import ists from "../assets/ists.png"
import juniper from "../assets/juniper.png"
import hoppecke from "../assets/hoppecke.png"
import hwgroup from "../assets/hwgroup.png"
import huawei from "../assets/huawei.png"
import arista from "../assets/arista.png"
import inform from "../assets/inform.png"
import dell from "../assets/dell.png"

import { useLanguage } from "../i18n"

function Partners() {
  const { t } = useLanguage()

  const partners = [
    { name: "CIRCUTOR", logo: circutor },
    { name: "Remingtons", logo: remingtons },
    { name: "Salicru", logo: salicru },
    { name: "ISTS", logo: ists },
    { name: "Juniper", logo: juniper },
    { name: "Hoppecke", logo: hoppecke },
    { name: "HW Group", logo: hwgroup },
    { name: "Huawei", logo: huawei },
    { name: "Arista", logo: arista },
    { name: "INFORM", logo: inform },
    { name: "Dell", logo: dell }
  ]

  return (
    <section className="partners-section">

      {/* SECTION HEADING */}
      <div className="partners-heading">
        <span className="section-label">
          {t("our_partners")}
        </span>

        <h2>
          {t("trusted_by_industry_leaders")}
        </h2>

        <p>
          {t("together_with_our_trusted_partners")}
        </p>
      </div>

      {/* PARTNERS SLIDER */}
      <div className="partners-slider">
        <div className="partners-track">
          {[...partners, ...partners].map((partner, index) => (
            <div
              className="partner-logo"
              key={`${partner.name}-${index}`}
            >
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default Partners
