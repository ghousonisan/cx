import { Link } from "react-router-dom";

import { cs } from "@/components/case-study/asset";
import { cx } from "@/lib/cx";
import { CategoryHeading, Copy } from "./shared";
import shared from "./shared.module.css";
import styles from "./branding.module.css";

/** The cover tile is the link; the others repeat it for the mouse only. */
const TILES = [
  { image: "brand-bag.webp", className: styles.bag },
  { image: "brand-logo.svg", className: styles.logo },
  { image: "brand-necklace.webp", className: styles.necklace },
  { image: "brand-thankyou.webp", className: styles.thanks },
  { image: "brand-pouch.webp", className: styles.pouch },
];

const TO = "/case-studies/inilaxa-branding";

export function Branding() {
  return (
    <section className={cx(shared.wrap, styles.section)}>
      <CategoryHeading big title="Branding & Packaging" className={styles.heading}>
        The whole brand look: logo, colours, type and packaging.
      </CategoryHeading>

      <div className={styles.grid}>
        <Link to={TO} className={cx(styles.tile, styles.box)}>
          <img src={cs("brand-box.webp")} alt="" loading="lazy" />
          <span className={styles.caption}>
            <b>Inilaxa</b>
            <Copy wide="Logo, colours, type and packaging" narrow="Logo and packaging" />
          </span>
        </Link>
        {TILES.map(({ image, className }) => (
          <Link key={image} to={TO} aria-hidden="true" tabIndex={-1} className={cx(styles.tile, className)}>
            <img src={cs(image)} alt="" loading="lazy" />
          </Link>
        ))}
      </div>
    </section>
  );
}
