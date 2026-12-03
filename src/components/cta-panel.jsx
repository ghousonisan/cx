import { asset } from "@/lib/assets";
import { PrimaryButton } from "./ui";
import styles from "./cta-panel.module.css";

/**
 * The navy gradient call-to-action panel that closes most pages in the design.
 */
export function CtaPanel({
  title,
  body,
  action = "Start a Project",
  to = "/contact",
  onAction,
  compact = false,
  topGap,
}) {
  return (
    <section
      className={compact ? `${styles.section} ${styles.tight}` : styles.section}
      style={topGap ? { "--cta-top": `${topGap}px` } : undefined}
    >
      <div
        className={styles.panel}
        style={{ backgroundImage: `url("${asset.ctaBg}")` }}
      >
        <div className={styles.inner}>
          <div className={styles.copy}>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.body}>{body}</p>
          </div>
          <PrimaryButton
            to={to}
            onClick={onAction}
            className={styles.action}
          >
            {action}
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
