import { Link } from "react-router-dom";

import { BrowserFrame, PhoneFrame } from "@/components/home/portfolio/shared";
import { cx } from "@/lib/cx";
import { useStartProject } from "@/lib/start-project";
import styles from "./kit.module.css";

export { cs } from "./asset";

export const kit = styles;

/** Full-width band whose content sits between the site-wide page gutters. */
export function Band({ as: Tag = "section", className, children, ...rest }) {
  return (
    <Tag className={cx(styles.wrap, className)} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Top bar of a case study: back link, optional client logo, link to the live
 * site. `theme` carries the page's own classes for the parts it restyles.
 */
export function TopBar({ logo, href, visit, theme = {} }) {
  return (
    <header className={cx(styles.bar, logo && styles.branded, theme.bar)}>
      {logo ? <div className={cx(styles.logo, theme.logo)}>{logo}</div> : null}
      <Link to="/" className={cx(styles.back, theme.back)}>
        Back to portfolio
      </Link>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cx(styles.visit, theme.visit)}>
          <span className={styles.wide}>{visit}</span>
          <span className={styles.narrow}>Visit site</span>
        </a>
      ) : null}
    </header>
  );
}

export function Desktop({ className, ...rest }) {
  return <BrowserFrame className={cx(styles.screen, className)} {...rest} />;
}

export function Phone({ className, ...rest }) {
  return <PhoneFrame className={cx(styles.screen, className)} {...rest} />;
}

/** Closing band: a question and the button that opens the enquiry form. */
export function NextStep({ title, action, theme = {} }) {
  const { openModal } = useStartProject();

  return (
    <section className={cx(styles.cta, theme.cta)}>
      <h2>{title}</h2>
      <button type="button" onClick={openModal} className={cx(styles.button, theme.button)}>
        {action}
      </button>
    </section>
  );
}
