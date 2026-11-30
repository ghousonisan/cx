import { cx } from "@/lib/cx";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { site } from "@/lib/site";

import styles from "./brand.module.css";

/**
 * The CipherMuteX lockup. The header and the footer draw the same mark from
 * two different exported layer sets, so each keeps its own source SVGs.
 */
export function BrandLockup({ variant = "header", className }) {
  const isFooter = variant === "footer";

  return (
    <Link
      to="/"
      className={cx(styles.lockup, className)}
      aria-label={`${site.name} — home`}
    >
      {isFooter ? (
        <span className={styles.markFooter}>
          <img src={asset.symbolLeft} alt="" />
          <img src={asset.symbolRight} alt="" />
        </span>
      ) : (
        <span className={styles.markHeader}>
          <img src={asset.group34} alt="" />
          <img src={asset.group37} alt="" />
        </span>
      )}

      <span className={styles.words}>
        <span className={isFooter ? styles.footerName : styles.name}>
          {site.name}
        </span>
        <span className={isFooter ? styles.footerTagline : styles.tagline}>
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
