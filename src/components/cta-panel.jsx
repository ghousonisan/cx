import { asset } from "@/lib/assets";
import { useStartProject } from "@/lib/start-project";
import AnimatedContent from "./animated-content";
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
  const { openModal } = useStartProject();
  const opensProjectModal = action === "Start a Project" && to === "/contact";

  return (
    <section
      className={compact ? `${styles.section} ${styles.tight}` : styles.section}
      style={topGap ? { "--cta-top": `${topGap}px` } : undefined}
    >
      <AnimatedContent distance={56} scale={0.98} duration={0.8} threshold={0.15}>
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
              onClick={onAction ?? (opensProjectModal ? openModal : undefined)}
              className={styles.action}
            >
              {action}
            </PrimaryButton>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
