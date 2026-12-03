import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { cx } from "@/lib/cx";
import styles from "./ui.module.css";

/** Page gutter + max width used by every section of the design. */
export function Container({ className, children }) {
  return <div className={cx(styles.container, className)}>{children}</div>;
}

/**
 * Figma: "Primary CTA Button" — solid blue, arrow suffix.
 * Pass `onClick` (e.g. to open the "Start a Project" overlay) instead of
 * `to` to render it as a button rather than a navigation link.
 */
export function PrimaryButton({
  children,
  to = "/contact",
  onClick,
  withArrow = true,
  block = false,
  className,
}) {
  const content = (
    <>
      {children}
      {withArrow ? (
        <img src={asset.arrowRight02} alt="" className={styles.buttonIcon} />
      ) : null}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cx(styles.primary, block && styles.block, className)}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      to={to}
      className={cx(styles.primary, block && styles.block, className)}
    >
      {content}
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

/**
 * Figma: "Secondary CTA Button" — outlined, call icon. On hover the phone
 * icon turns smoothly in place (a CSS rotation), not a crossfade.
 */
export function SecondaryButton({ children, to = "/contact", onClick, className }) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cx(styles.secondary, className)}
      >
        {children}
        <img src={asset.call02} alt="" className={styles.callIcon} />
      </button>
    );
  }

  return (
    <Link to={to} className={cx(styles.secondary, className)}>
      {children}
      <img src={asset.call02} alt="" className={styles.callIcon} />
    </Link>
  );
}

/** Small pill above a section heading ("Tech Stack", "AI Stack", …). */
export function EyebrowPill({ children, tone = "ice", className }) {
  return (
    <span
      className={cx(
        tone === "ice" ? styles.pillIce : styles.pillWhite,
        className,
      )}
    >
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
