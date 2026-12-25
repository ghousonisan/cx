import { Link } from "react-router-dom";

import { cs } from "@/components/case-study/asset";
import { cx } from "@/lib/cx";
import { CategoryHeading, Copy } from "./shared";
import shared from "./shared.module.css";
import styles from "./branding.module.css";

/** The cover tile is the link; the others repeat it for the mouse only. */
const TILES = [
  { image: "brand-bag.webp", className: styles.bag, from: "0 0 100% 0" },
  { image: "brand-logo.svg", className: styles.logo, move: "gilt" },
  { image: "brand-necklace.webp", className: styles.necklace, from: "0 100% 0 0" },
  { image: "brand-thankyou.webp", className: styles.thanks, from: "0 0 0 100%" },
  { image: "brand-pouch.webp", className: styles.pouch, from: "100% 0 0 0" },
];

const TO = "/case-studies/inilaxa-branding";

export function Branding() {
  return (
    <section className={cx(shared.wrap, styles.section)}>
      <CategoryHeading big title="Branding & Packaging" className={styles.heading}>
        The whole brand look: logo, colours, type and packaging.
      </CategoryHeading>

      <div className={styles.grid}>
        <Link to={TO} data-scene className={cx(styles.tile, styles.box)}>
          <img src={cs("brand-box.webp")} alt="" loading="lazy" data-move="unwrap" style={{ "--from": "50% 0" }} />
          <span data-move="fade" className={styles.caption} style={{ "--wait": "0.8s" }}>
            <b>Inilaxa</b>
            <Copy wide="Logo, colours, type and packaging" narrow="Logo and packaging" />
            <span className={cx(shared.pill, styles.captionButton)}>More details</span>
          </span>
        </Link>
        {TILES.map(({ image, className, from, move = "unwrap" }) => (
          <Link key={image} to={TO} data-scene aria-hidden="true" tabIndex={-1} className={cx(styles.tile, className)}>
            <img src={cs(image)} alt="" loading="lazy" data-move={move} style={{ "--from": from, "--wait": "0.15s" }} />
          </Link>
        ))}
      </div>

      <Link to={TO} aria-label="More details: Inilaxa branding" className={cx(shared.pill, styles.button)}>
        More details
      </Link>
    </section>
  );
}
