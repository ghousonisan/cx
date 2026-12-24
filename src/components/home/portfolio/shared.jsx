import { Link } from "react-router-dom";

import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import styles from "./shared.module.css";

/** Copy that is worded differently on the narrow layout. */
export function Copy({ wide, narrow }) {
  return (
    <>
      <span className={styles.wide}>{wide}</span>
      <span className={styles.narrow}>{narrow}</span>
    </>
  );
}

/** Desktop screenshot in a browser window. Its width comes from `--w`. */
export function BrowserFrame({ src, alt = "", bar = "browser-bar.svg", eager, className, ...rest }) {
  return (
    <div className={cx(styles.browser, className)} {...rest}>
      <img src={art(src)} alt={alt} loading={eager ? "eager" : "lazy"} className={styles.browserShot} />
      <img src={art(bar)} alt="" className={styles.browserBar} />
    </div>
  );
}

/** Mobile screenshot in a phone body. Its width comes from `--w`. */
export function PhoneFrame({ src, alt = "", eager, className, ...rest }) {
  return (
    <div className={cx(styles.phone, className)} {...rest}>
      <img src={art(src)} alt={alt} loading={eager ? "eager" : "lazy"} className={styles.phoneShot} />
    </div>
  );
}

/** Category title with its supporting line. `big` is the 72px version. */
export function CategoryHeading({ title, children, big = false, className }) {
  return (
    <header data-scene className={cx(styles.heading, big && styles.headingBig, className)}>
      <h2 data-move="title">{title}</h2>
      <p data-move="fade" style={{ "--wait": "0.2s" }}>{children}</p>
    </header>
  );
}

/**
 * Text link with an arrow. `tone` picks the arrow drawn for that card;
 * `narrowIcon` swaps it on the phone layout.
 */
export function Action({ children, to, href, tone = "white", narrowIcon, className }) {
  const icon = href ? "arrow-up-right" : "arrow-right";
  const content = (
    <>
      {children}
      <picture className={href ? styles.arrowOut : styles.arrow}>
        {narrowIcon ? (
          <source media="(max-width: 767px)" srcSet={art(`${narrowIcon}-${tone}.svg`)} />
        ) : null}
        <img src={art(`${icon}-${tone}.svg`)} alt="" />
      </picture>
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cx(styles.action, className)}>
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={cx(styles.action, className)}>
        {content}
      </Link>
    );
  }

  return <span className={cx(styles.action, className)}>{content}</span>;
}

/**
 * Makes a whole card open its case study. Goes first in the card. Cards that
 * also have a visible case-study link leave out `label`, which keeps this
 * second link away from the keyboard and screen readers.
 */
export function CardLink({ slug, label }) {
  return (
    <Link
      to={`/case-studies/${slug}`}
      className={styles.cardLink}
      {...(label ? { "aria-label": label } : { "aria-hidden": true, tabIndex: -1 })}
    />
  );
}

/** Case-study call to action. */
export function CaseStudyAction({ slug, children, ...rest }) {
  return (
    <Action to={`/case-studies/${slug}`} {...rest}>
      {children}
    </Action>
  );
}

export function SampleTag({ children = "Sample data", small = false, className }) {
  return <span className={cx(styles.sample, small && styles.sampleSmall, className)}>{children}</span>;
}

export function StatusChip({ children, dot, className }) {
  return (
    <span className={cx(styles.chip, className)}>
      {dot ? <img src={art(dot)} alt="" /> : null}
      {children}
    </span>
  );
}

/** Decorative rounded tiles behind a dark or tinted panel. */
export function Tiles({ count, className }) {
  return (
    <div data-tiles className={cx(styles.tiles, className)} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}

/* --- Client marks. Each scales from the font size of its wrapper. --- */

export function Ak57Brand({ className, ...rest }) {
  return (
    <span className={cx(styles.ak57, className)} {...rest}>
      <img src={art("logo-ak57.webp")} alt="" />
      <span>
        <b>AK57</b>
        <small>MENS WORLD · DINDIGUL</small>
      </span>
    </span>
  );
}

export function InilaxaBrand({ className }) {
  return (
    <span className={cx(styles.inilaxa, className)}>
      <img src={art("logo-inilaxa.webp")} alt="" />
      <b>INILAXA</b>
    </span>
  );
}

export function SkBrand({ className }) {
  return (
    <span className={cx(styles.sk, className)}>
      <b>SK</b> <span>ONE WAY CABS</span>
    </span>
  );
}

/** Logo cropped out of a larger transparent canvas, as placed in the design. */
export function CroppedLogo({ src, alt, className }) {
  return (
    <span className={cx(styles.cropped, className)}>
      <img src={art(src)} alt={alt} />
    </span>
  );
}
