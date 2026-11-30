import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { cx } from "@/lib/cx";
import styles from "./ui.module.css";

/** Page gutter + max width used by every section of the design. */
export function Container({ className, children }) {
  return <div className={cx(styles.container, className)}>{children}</div>;
}

/** Figma: "Primary CTA Button" — solid blue, arrow suffix. */
export function PrimaryButton({
  children,
  to = "/contact",
  withArrow = true,
  block = false,
  className,
}) {
  return (
    <Link
      to={to}
      className={cx(styles.primary, block && styles.block, className)}
    >
      {children}
      {withArrow ? (
        <img src={asset.arrowRight02} alt="" className={styles.buttonIcon} />
      ) : null}
    </Link>
  );
}

/** Figma: "Primary CTA Button" dark variant — charcoal gradient. */
export function DarkButton({
  children,
  to = "/contact",
  withArrow = false,
  className,
}) {
  return (
    <Link to={to} className={cx(styles.dark, className)}>
      {children}
      {withArrow ? (
        <img src={asset.arrowRight02} alt="" className={styles.buttonIcon} />
      ) : null}
    </Link>
  );
}

/** Figma: "Secondary CTA Button" — outlined, call icon. */
export function SecondaryButton({ children, to = "/contact", className }) {
  return (
    <Link to={to} className={cx(styles.secondary, className)}>
      {children}
      <img src={asset.call02} alt="" className={styles.buttonIcon} />
    </Link>
  );
}

/** Small pill above a section heading ("Tech Stack", "AI Stack", …). */
export function EyebrowPill({ children, tone = "ice" }) {
  return (
    <span className={tone === "ice" ? styles.pillIce : styles.pillWhite}>
      {children}
    </span>
  );
}

/** Centred section heading + sub-heading pair. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "default",
  className,
  children,
}) {
  return (
    <div
      className={cx(
        styles.heading,
        tone === "invert" && styles.invert,
        className,
      )}
    >
      {eyebrow}
      <h2 className={styles.headingTitle}>{title}</h2>
      {subtitle ? <p className={styles.headingSubtitle}>{subtitle}</p> : null}
      {children}
    </div>
  );
}
