import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { CategoryHeading } from "./shared";
import shared from "./shared.module.css";
import styles from "./logos.module.css";

export function Logos() {
  return (
    <section className={cx(shared.wrap, styles.section)}>
      <CategoryHeading big title="Logos" className={styles.heading}>
        Single logos we designed for our clients.
      </CategoryHeading>

      <div className={styles.grid}>
        <div data-scene className={cx(styles.tile, styles.logo)}>
          <img src={art("logo-samudhra-herbs.svg")} alt="Samudhra Herbs logo" loading="lazy" data-move="brew" />
        </div>
        {/* The same logo, close up on its leaf. */}
        <div data-scene className={cx(styles.tile, styles.detail)}>
          <img src={art("logo-samudhra-herbs-leaf.svg")} alt="" loading="lazy" data-move="lens" style={{ "--wait": "0.2s" }} />
        </div>
      </div>
    </section>
  );
}
