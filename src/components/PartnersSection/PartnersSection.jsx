import Title from "../Title/Title";
import styles from "./PartnersSection.module.scss";

import Pognali from "../../assets/images/PartnersSection/pognali.png";
import SM from "../../assets/images/PartnersSection/sm.png";
import travelline from "../../assets/images/PartnersSection/travelline.png";
import RWB from "../../assets/images/PartnersSection/rwb-logo.png";
import Softline from "../../assets/images/PartnersSection/softline.png";

const PartnersSection = () => {
  const partners = [
    {
      src: travelline,
      alt: "Travelline",
      slotClassName: styles.partnerLogoWideSlot,
      className: styles.partnerLogoWide,
    },
    {
      src: Pognali,
      alt: "Pognali",
      slotClassName: styles.partnerLogoWideSlot,
      className: styles.partnerLogoWide,
    },
    {
      src: SM,
      alt: "SM",
      slotClassName: styles.partnerLogoTallSlot,
      className: styles.partnerLogoTall,
    },
    {
      src: RWB,
      alt: "RWB",
      slotClassName: styles.partnerLogoCompactSlot,
      className: styles.partnerLogoRwb,
    },
    {
      src: Softline,
      alt: "Softline",
      slotClassName: styles.partnerLogoCompactSlot,
      className: styles.partnerLogoCompact,
    },
  ];

  return (
    <div className={styles.partners}>
      <div className={styles.section__wrap}>
        <div className={styles.partners__container}>
          <Title className={styles.section__containerTitle}>
            ПАРТНЕРЫ КОНФЕРЕНЦИИ
          </Title>
          <ul className={styles.partners__list}>
            <li className={styles.partners__item}>
              {partners.map((logo) => (
                <div
                  key={logo.alt}
                  className={`${styles.partnerLogoSlot} ${logo.slotClassName}`}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={`${styles.partnerLogo} ${logo.className}`}
                  />
                </div>
              ))}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PartnersSection;
