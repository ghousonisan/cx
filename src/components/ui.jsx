import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { cx } from "@/lib/cx";
import styles from "./ui.module.css";

/** Page gutter + max width used by every section of the design. */
export function Container({ className, children, ref }) {
  return (
    <div ref={ref} className={cx(styles.container, className)}>
      {children}
    </div>
  );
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
  onClick,
  withArrow = false,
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
      <button type="button" onClick={onClick} className={cx(styles.dark, className)}>
        {content}
      </button>
    );
  }

  return (
    <Link to={to} className={cx(styles.dark, className)}>
      {content}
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

/** Outlined pill above an interior page's headline, matching the 1px gradient border spec. */
export function HeroPill({ children, className }) {
  const ref = useRef(null);
  const gradId = useId();
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      setSize((prev) =>
        prev.width === width && prev.height === height ? prev : { width, height },
      );
    };

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={cx(
        styles.heroPill,
        !size.width && styles.heroPillFallback,
        className,
      )}
    >
      {size.width > 0 ? (
        <svg
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          className={styles.heroPillSvg}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#C3D9FF" />
              <stop offset="100%" stopColor="#0D244B" />
            </linearGradient>
          </defs>
          <rect
            x="0.5"
            y="0.5"
            width={Math.max(1, size.width - 1)}
            height={Math.max(1, size.height - 1)}
            rx={Math.max(1, (size.height - 1) / 2)}
            fill="rgba(255, 255, 255, 0.21)"
            stroke={`url(#${gradId})`}
            strokeWidth="1"
          />
        </svg>
      ) : null}
      <span className={styles.heroPillLabel}>{children}</span>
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
